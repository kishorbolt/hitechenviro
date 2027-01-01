import crypto from "crypto";

export type VideoVariant = "desktop" | "mobile" | "hls";

const PROCESS_FALLBACK_SECRET = crypto
  .createHash("sha256")
  .update(
    `hitech-enviro-solutions|media-signing-key-v2|${process.env.VERCEL_PROJECT_ID ?? "local"}`
  )
  .digest("hex");

function getSigningSecret(): string {
  return process.env.MEDIA_SIGNING_SECRET || PROCESS_FALLBACK_SECRET;
}

export function createMediaToken(
  variant: VideoVariant,
  ttlSeconds = 14400
): { token: string; expiresAt: number } {
  const now = Math.floor(Date.now() / 1000);
  // Bucket expiry to 1-hour windows so valid signed segment URLs can cache
  // cleanly on Vercel's edge CDN near the visitor instead of hitting origin every request.
  const bucketedNow = Math.ceil(now / 3600) * 3600;
  const expiresAt = bucketedNow + ttlSeconds;
  const payload = `${variant}.${expiresAt}`;
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");
  return {
    token: `${payload}.${sig}`,
    expiresAt,
  };
}

export function createSignedHeroUrl(
  variant: "desktop" | "mobile",
  ttlSeconds = 7200
): string {
  const { token } = createMediaToken(variant, ttlSeconds);
  return `/api/media/hero?token=${encodeURIComponent(token)}`;
}

export function createSignedHlsUrl(ttlSeconds = 7200): string {
  const { token } = createMediaToken("hls", ttlSeconds);
  return `/api/media/hls/master.m3u8?token=${encodeURIComponent(token)}`;
}

export function verifyMediaToken(
  token: string | null
): { valid: true; variant: VideoVariant } | { valid: false } {
  if (!token) return { valid: false };
  const parts = token.split(".");
  if (parts.length !== 3) return { valid: false };

  const [variantRaw, expRaw, sig] = parts;
  if (
    variantRaw !== "desktop" &&
    variantRaw !== "mobile" &&
    variantRaw !== "hls"
  ) {
    return { valid: false };
  }

  const expiresAt = Number(expRaw);
  if (!Number.isFinite(expiresAt) || expiresAt < Math.floor(Date.now() / 1000)) {
    return { valid: false };
  }

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(`${variantRaw}.${expRaw}`)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return { valid: false };
  }

  return { valid: true, variant: variantRaw };
}

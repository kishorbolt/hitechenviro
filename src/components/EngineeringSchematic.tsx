import type { SchematicKind } from "@/data/services";

interface EngineeringSchematicProps {
  kind: SchematicKind;
  title?: string;
  tag?: string;
  className?: string;
}

/**
 * Renders technical CAD-inspired architectural/process line drawings for
 * divisions & portfolio entries where dedicated site photography is pending.
 */
export function EngineeringSchematic({
  kind,
  title,
  tag,
  className = "",
}: EngineeringSchematicProps) {
  return (
    <div
      className={`relative overflow-hidden bg-[#081A33] text-white select-none ${className}`}
    >
      {/* Corner registration marks */}
      <div className="absolute top-3 left-3 h-3 w-3 border-t border-l border-emerald-400/60" />
      <div className="absolute top-3 right-3 h-3 w-3 border-t border-r border-emerald-400/60" />
      <div className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-emerald-400/60" />
      <div className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-emerald-400/60" />

      {/* Technical Drawing SVG */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-5">
        <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {tag ?? "HES ENGINEERING SPEC"}
          </span>
          <span className="text-emerald-300/90">ISO 9001:2015</span>
        </div>

        <div className="my-auto flex items-center justify-center py-3">
          {kind === "peb" && (
            <svg
              viewBox="0 0 360 150"
              className="w-full max-w-[300px] stroke-current text-sky-200/90"
              fill="none"
              strokeWidth="1.35"
              aria-hidden="true"
            >
              {/* Ground line */}
              <line x1="20" y1="128" x2="340" y2="128" strokeOpacity="0.4" />
              {/* Primary PEB portal frame */}
              <path
                d="M45 128 L45 58 L180 24 L315 58 L315 128"
                stroke="#34d399"
                strokeWidth="2"
              />
              {/* Internal tapered columns & rafters */}
              <path
                d="M54 128 L54 63 L180 32 L306 63 L306 128"
                strokeOpacity="0.7"
              />
              {/* Secondary Z/C purlins */}
              <line x1="90" y1="47" x2="90" y2="128" strokeDasharray="3 3" strokeOpacity="0.45" />
              <line x1="135" y1="36" x2="135" y2="128" strokeDasharray="3 3" strokeOpacity="0.45" />
              <line x1="180" y1="24" x2="180" y2="128" strokeDasharray="3 3" strokeOpacity="0.45" />
              <line x1="225" y1="36" x2="225" y2="128" strokeDasharray="3 3" strokeOpacity="0.45" />
              <line x1="270" y1="47" x2="270" y2="128" strokeDasharray="3 3" strokeOpacity="0.45" />
              {/* Clear span dimension line */}
              <line x1="45" y1="140" x2="315" y2="140" stroke="#10b981" strokeOpacity="0.75" />
              <line x1="45" y1="135" x2="45" y2="145" stroke="#10b981" />
              <line x1="315" y1="135" x2="315" y2="145" stroke="#10b981" />
              {/* Crane / bay doors */}
              <rect x="75" y="84" width="60" height="44" strokeOpacity="0.65" />
              <rect x="225" y="84" width="60" height="44" strokeOpacity="0.65" />
            </svg>
          )}

          {kind === "steel" && (
            <svg
              viewBox="0 0 360 150"
              className="w-full max-w-[300px] stroke-current text-sky-200/90"
              fill="none"
              strokeWidth="1.35"
              aria-hidden="true"
            >
              {/* Multi-tier structural steel grid */}
              <line x1="28" y1="128" x2="332" y2="128" strokeOpacity="0.45" />
              {/* Columns */}
              <line x1="55" y1="26" x2="55" y2="128" stroke="#34d399" strokeWidth="2.2" />
              <line x1="138" y1="26" x2="138" y2="128" stroke="#34d399" strokeWidth="2.2" />
              <line x1="222" y1="26" x2="222" y2="128" stroke="#34d399" strokeWidth="2.2" />
              <line x1="305" y1="26" x2="305" y2="128" stroke="#34d399" strokeWidth="2.2" />
              {/* Mezzanine & roof girders */}
              <line x1="55" y1="32" x2="305" y2="32" strokeWidth="2" />
              <line x1="55" y1="78" x2="305" y2="78" stroke="#10b981" strokeWidth="2" />
              {/* Cross bracing */}
              <line x1="55" y1="78" x2="138" y2="128" strokeDasharray="4 3" strokeOpacity="0.6" />
              <line x1="138" y1="78" x2="55" y2="128" strokeDasharray="4 3" strokeOpacity="0.6" />
              <line x1="222" y1="32" x2="305" y2="78" strokeDasharray="4 3" strokeOpacity="0.6" />
              <line x1="305" y1="32" x2="222" y2="78" strokeDasharray="4 3" strokeOpacity="0.6" />
              {/* Gusset nodes */}
              <circle cx="138" cy="78" r="4" fill="#10b981" stroke="none" />
              <circle cx="222" cy="78" r="4" fill="#10b981" stroke="none" />
            </svg>
          )}

          {kind === "cladding" && (
            <svg
              viewBox="0 0 360 150"
              className="w-full max-w-[300px] stroke-current text-sky-200/90"
              fill="none"
              strokeWidth="1.35"
              aria-hidden="true"
            >
              {/* Facade & cladding panel elevation */}
              <rect x="44" y="24" width="272" height="104" stroke="#34d399" strokeWidth="1.8" />
              {/* Vertical & horizontal mullion grid */}
              <line x1="112" y1="24" x2="112" y2="128" strokeOpacity="0.6" />
              <line x1="180" y1="24" x2="180" y2="128" strokeOpacity="0.6" />
              <line x1="248" y1="24" x2="248" y2="128" strokeOpacity="0.6" />
              <line x1="44" y1="58" x2="316" y2="58" strokeOpacity="0.6" />
              <line x1="44" y1="92" x2="316" y2="92" strokeOpacity="0.6" />
              {/* Glazing diagonal reflections */}
              <line x1="124" y1="34" x2="138" y2="48" stroke="#10b981" strokeOpacity="0.8" />
              <line x1="192" y1="68" x2="208" y2="84" stroke="#10b981" strokeOpacity="0.8" />
              <line x1="260" y1="34" x2="274" y2="48" stroke="#10b981" strokeOpacity="0.8" />
              {/* Insulated PUF / Galvalume profile section */}
              <polyline
                points="52,118 60,104 70,104 78,118 88,118 96,104 104,104"
                stroke="#34d399"
                strokeWidth="1.6"
              />
            </svg>
          )}

          {kind === "water" && (
            <svg
              viewBox="0 0 360 150"
              className="w-full max-w-[300px] stroke-current text-sky-200/90"
              fill="none"
              strokeWidth="1.4"
              aria-hidden="true"
            >
              {/* ETP -> Clarifier -> UF/RO -> ZLD process blocks */}
              <rect x="24" y="48" width="58" height="48" rx="3" strokeOpacity="0.85" />
              <rect x="108" y="48" width="64" height="48" rx="3" stroke="#34d399" strokeWidth="1.8" />
              <rect x="198" y="48" width="60" height="48" rx="3" strokeOpacity="0.85" />
              <rect x="284" y="48" width="52" height="48" rx="3" stroke="#34d399" strokeWidth="1.8" />
              {/* Flow pipes */}
              <line x1="82" y1="72" x2="108" y2="72" stroke="#10b981" strokeWidth="1.8" />
              <line x1="172" y1="72" x2="198" y2="72" stroke="#10b981" strokeWidth="1.8" />
              <line x1="258" y1="72" x2="284" y2="72" stroke="#10b981" strokeWidth="1.8" />
              {/* Lamella plates inside clarifier */}
              <line x1="122" y1="86" x2="136" y2="58" strokeOpacity="0.6" />
              <line x1="134" y1="86" x2="148" y2="58" strokeOpacity="0.6" />
              <line x1="146" y1="86" x2="160" y2="58" strokeOpacity="0.6" />
              {/* Membrane lines in RO */}
              <line x1="208" y1="62" x2="248" y2="62" strokeDasharray="3 2" strokeOpacity="0.7" />
              <line x1="208" y1="72" x2="248" y2="72" strokeDasharray="3 2" strokeOpacity="0.7" />
              <line x1="208" y1="82" x2="248" y2="82" strokeDasharray="3 2" strokeOpacity="0.7" />
              {/* Return recycle loop */}
              <path
                d="M310 96 L310 120 L53 120 L53 96"
                stroke="#10b981"
                strokeDasharray="4 3"
                strokeOpacity="0.7"
              />
            </svg>
          )}

          {kind === "pipeline" && (
            <svg
              viewBox="0 0 360 150"
              className="w-full max-w-[300px] stroke-current text-sky-200/90"
              fill="none"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              {/* Main header line */}
              <line x1="28" y1="75" x2="332" y2="75" stroke="#34d399" strokeWidth="2.2" />
              {/* Flanges */}
              <line x1="88" y1="63" x2="88" y2="87" strokeWidth="2" />
              <line x1="94" y1="63" x2="94" y2="87" strokeWidth="2" />
              <line x1="266" y1="63" x2="266" y2="87" strokeWidth="2" />
              <line x1="272" y1="63" x2="272" y2="87" strokeWidth="2" />
              {/* Electromagnetic flow meter node */}
              <circle cx="180" cy="75" r="22" fill="#081A33" stroke="#34d399" strokeWidth="2" />
              <path d="M168 75 L176 66 L184 82 L192 75" stroke="#10b981" strokeWidth="1.8" />
              {/* Branch riser */}
              <path d="M130 75 L130 35 L230 35 L230 75" strokeOpacity="0.7" />
              <rect x="164" y="25" width="32" height="20" rx="2" fill="#081A33" strokeOpacity="0.9" />
            </svg>
          )}

          {kind === "om" && (
            <svg
              viewBox="0 0 360 150"
              className="w-full max-w-[300px] stroke-current text-sky-200/90"
              fill="none"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              {/* Telemetry & continuous monitoring graph */}
              <rect x="34" y="28" width="292" height="94" rx="4" strokeOpacity="0.45" />
              <line x1="34" y1="92" x2="326" y2="92" strokeDasharray="3 3" strokeOpacity="0.3" />
              <line x1="34" y1="62" x2="326" y2="62" strokeDasharray="3 3" strokeOpacity="0.3" />
              <polyline
                points="46,96 86,82 126,86 166,58 206,64 246,46 286,52 314,42"
                stroke="#34d399"
                strokeWidth="2.2"
              />
              <circle cx="166" cy="58" r="3.5" fill="#10b981" stroke="none" />
              <circle cx="246" cy="46" r="3.5" fill="#10b981" stroke="none" />
              <circle cx="314" cy="42" r="4" fill="#34d399" stroke="none" />
            </svg>
          )}
        </div>

        {title && (
          <div className="border-t border-white/10 pt-2.5 text-xs font-medium text-slate-200 truncate">
            {title}
          </div>
        )}
      </div>
    </div>
  );
}

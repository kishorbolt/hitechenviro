import {
  Building,
  Layers,
  PanelTop,
  Droplets,
  GitFork,
  Wrench,
  FlaskConical,
  Zap,
  Microscope,
  Building2,
  Factory,
} from "lucide-react";
import type { SchematicKind } from "@/data/services";
import type { IndustryItem } from "@/data/industries";

export function ServiceIcon({
  kind,
  className = "h-6 w-6",
}: {
  kind: SchematicKind;
  className?: string;
}) {
  switch (kind) {
    case "peb":
      return <Building className={className} aria-hidden="true" />;
    case "steel":
      return <Layers className={className} aria-hidden="true" />;
    case "cladding":
      return <PanelTop className={className} aria-hidden="true" />;
    case "water":
      return <Droplets className={className} aria-hidden="true" />;
    case "pipeline":
      return <GitFork className={className} aria-hidden="true" />;
    case "om":
      return <Wrench className={className} aria-hidden="true" />;
  }
}

export function IndustryIcon({
  name,
  className = "h-6 w-6",
}: {
  name: IndustryItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "FlaskConical":
      return <FlaskConical className={className} aria-hidden="true" />;
    case "Layers":
      return <Layers className={className} aria-hidden="true" />;
    case "Zap":
      return <Zap className={className} aria-hidden="true" />;
    case "Microscope":
      return <Microscope className={className} aria-hidden="true" />;
    case "Building2":
      return <Building2 className={className} aria-hidden="true" />;
    case "Factory":
      return <Factory className={className} aria-hidden="true" />;
  }
}

import { DryingStage, Thickness, StorageMethod } from "./types";

// Research-based drying times in hours
// Sources: The Pottery Wheel, Soul Ceramics, Pottery Crafters, Ceramic Arts Network
const DRYING_ESTIMATES: Record<
  Thickness,
  Record<StorageMethod, Record<string, number>>
> = {
  thin: {
    open_air: {
      wet_to_leather_hard: 6,
      leather_hard_to_bone_dry: 36,
      bone_dry_to_ready: 12,
    },
    under_plastic: {
      wet_to_leather_hard: 15,
      leather_hard_to_bone_dry: 60,
      bone_dry_to_ready: 12,
    },
    damp_box: {
      wet_to_leather_hard: 36,
      leather_hard_to_bone_dry: 108,
      bone_dry_to_ready: 24,
    },
  },
  medium: {
    open_air: {
      wet_to_leather_hard: 12,
      leather_hard_to_bone_dry: 60,
      bone_dry_to_ready: 24,
    },
    under_plastic: {
      wet_to_leather_hard: 21,
      leather_hard_to_bone_dry: 96,
      bone_dry_to_ready: 24,
    },
    damp_box: {
      wet_to_leather_hard: 60,
      leather_hard_to_bone_dry: 168,
      bone_dry_to_ready: 24,
    },
  },
  thick: {
    open_air: {
      wet_to_leather_hard: 21,
      leather_hard_to_bone_dry: 108,
      bone_dry_to_ready: 24,
    },
    under_plastic: {
      wet_to_leather_hard: 36,
      leather_hard_to_bone_dry: 144,
      bone_dry_to_ready: 36,
    },
    damp_box: {
      wet_to_leather_hard: 96,
      leather_hard_to_bone_dry: 240,
      bone_dry_to_ready: 48,
    },
  },
};

const DRYING_STAGE_KEYS: Record<string, string> = {
  wet: "wet_to_leather_hard",
  leather_hard: "leather_hard_to_bone_dry",
  bone_dry: "bone_dry_to_ready",
};

// Post-bisque: only glazed→glaze_fired has a time estimate (glaze drying)
const GLAZE_DRY_HOURS = 24;

export function getEstimatedHours(
  thickness: Thickness,
  storageMethod: StorageMethod,
  currentStage: DryingStage
): number | null {
  const key = DRYING_STAGE_KEYS[currentStage];
  if (key) {
    return DRYING_ESTIMATES[thickness][storageMethod][key];
  }
  if (currentStage === "glazed") return GLAZE_DRY_HOURS;
  return null;
}

export function getEstimatedRangeText(
  thickness: Thickness,
  storageMethod: StorageMethod,
  currentStage: DryingStage
): string {
  const hours = getEstimatedHours(thickness, storageMethod, currentStage);
  if (hours === null) return "Ready when you are";

  if (hours < 24) {
    return `~${hours} hours`;
  }
  const days = Math.round(hours / 24);
  if (days === 1) return "~1 day";
  return `~${days} days`;
}

export const ALL_STAGES: DryingStage[] = [
  "wet",
  "leather_hard",
  "bone_dry",
  "ready_for_bisque",
  "bisque_fired",
  "glazed",
  "glaze_fired",
  "completed",
];

export function getNextStage(stage: DryingStage): DryingStage | null {
  const idx = ALL_STAGES.indexOf(stage);
  if (idx === -1 || idx >= ALL_STAGES.length - 1) return null;
  return ALL_STAGES[idx + 1];
}

export function getStageName(stage: DryingStage): string {
  const names: Record<DryingStage, string> = {
    wet: "Wet",
    leather_hard: "Leather Hard",
    bone_dry: "Bone Dry",
    ready_for_bisque: "Bisque Ready",
    bisque_fired: "Bisque Fired",
    glazed: "Glazed",
    glaze_fired: "Glaze Fired",
    completed: "Completed",
  };
  return names[stage];
}

export function getStageShortName(stage: DryingStage): string {
  const names: Record<DryingStage, string> = {
    wet: "Wet",
    leather_hard: "Leather",
    bone_dry: "Dry",
    ready_for_bisque: "Bisque",
    bisque_fired: "Fired",
    glazed: "Glazed",
    glaze_fired: "Glaze\u00a0F.",
    completed: "Done",
  };
  return names[stage];
}

export function getStageAction(stage: DryingStage): string {
  const actions: Record<DryingStage, string> = {
    wet: "Check if leather hard — good time to trim",
    leather_hard: "Unwrap gradually to avoid cracking",
    bone_dry: "Check for cracks before firing",
    ready_for_bisque: "Ready to load into the bisque kiln!",
    bisque_fired: "Plan your glaze — test tiles first!",
    glazed: "Let glaze dry fully before firing (~24hrs)",
    glaze_fired: "Let cool completely before handling",
    completed: "Your piece is finished!",
  };
  return actions[stage];
}

export function isDryingStage(stage: DryingStage): boolean {
  return ["wet", "leather_hard", "bone_dry"].includes(stage);
}

export type Urgency = "green" | "amber" | "red";

export function getUrgency(piece: {
  thickness: Thickness;
  storageMethod: StorageMethod;
  currentStage: DryingStage;
  transitions: { stage: DryingStage; timestamp: number }[];
  createdAt: number;
}): Urgency {
  const estimatedHours = getEstimatedHours(
    piece.thickness,
    piece.storageMethod,
    piece.currentStage
  );

  if (estimatedHours === null) return "green";

  const currentTransition = piece.transitions.find(
    (t) => t.stage === piece.currentStage
  );
  const stageStartTime = currentTransition
    ? currentTransition.timestamp
    : piece.createdAt;

  const hoursElapsed = (Date.now() - stageStartTime) / (1000 * 60 * 60);
  const ratio = hoursElapsed / estimatedHours;

  if (ratio >= 1.2) return "red";
  if (ratio >= 0.8) return "amber";
  return "green";
}

export function formatTimeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

export function formatDuration(ms: number): string {
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;

  if (days === 0) return `${hours}h`;
  if (remainingHours === 0) return `${days}d`;
  return `${days}d ${remainingHours}h`;
}

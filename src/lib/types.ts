export type FormType = "bowl" | "mug" | "plate" | "vase" | "other";
export type Thickness = "thin" | "medium" | "thick";
export type StorageMethod = "open_air" | "under_plastic" | "damp_box";
export type DryingStage =
  | "wet"
  | "leather_hard"
  | "bone_dry"
  | "ready_for_bisque"
  | "bisque_fired"
  | "glazed"
  | "glaze_fired"
  | "completed";

export interface StageTransition {
  stage: DryingStage;
  timestamp: number;
}

export interface PotteryPiece {
  id: string;
  name: string;
  clayType: string;
  formType: FormType;
  thickness: Thickness;
  storageMethod: StorageMethod;
  notes: string;
  currentStage: DryingStage;
  transitions: StageTransition[];
  createdAt: number;
  archived: boolean;
  archivedAt?: number;
  completionNotes?: string;
  completionImage?: string;
}

export interface WishlistItem {
  id: string;
  name: string;
  description: string;
  formType?: FormType;
  clayType?: string;
  glazes?: string;
  techniques?: string;
  madeFor?: string;
  referenceImage?: string;
  sketchData?: string;
  createdAt: number;
  started: boolean;
}

export interface ContentProject {
  id: string;
  pieceName: string;
  items: ContentItem[];
  createdAt: number;
}

export interface ContentItem {
  id: string;
  label: string;
  completed: boolean;
  notes?: string;
}

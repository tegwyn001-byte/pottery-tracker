import { PotteryPiece, DryingStage, WishlistItem, ContentProject, ContentItem } from "./types";

// ============ PIECES ============

const STORAGE_KEY = "pot-tracker-pieces";

function loadPieces(): PotteryPiece[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function savePieces(pieces: PotteryPiece[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pieces));
}

export function getAllPieces(): PotteryPiece[] {
  return loadPieces();
}

export function getActivePieces(): PotteryPiece[] {
  return loadPieces().filter((p) => !p.archived);
}

export function getArchivedPieces(): PotteryPiece[] {
  return loadPieces().filter((p) => p.archived);
}

export function getPieceById(id: string): PotteryPiece | undefined {
  return loadPieces().find((p) => p.id === id);
}

export function addPiece(
  piece: Omit<PotteryPiece, "id" | "currentStage" | "transitions" | "createdAt" | "archived">
): PotteryPiece {
  const newPiece: PotteryPiece = {
    ...piece,
    id: crypto.randomUUID(),
    currentStage: "wet",
    transitions: [{ stage: "wet", timestamp: Date.now() }],
    createdAt: Date.now(),
    archived: false,
  };
  const pieces = loadPieces();
  pieces.push(newPiece);
  savePieces(pieces);
  return newPiece;
}

export function advanceStage(id: string, newStage: DryingStage): void {
  const pieces = loadPieces();
  const piece = pieces.find((p) => p.id === id);
  if (!piece) return;
  piece.currentStage = newStage;
  piece.transitions.push({ stage: newStage, timestamp: Date.now() });
  savePieces(pieces);
}

export function archivePiece(
  id: string,
  completionNotes?: string,
  completionImage?: string
): void {
  const pieces = loadPieces();
  const piece = pieces.find((p) => p.id === id);
  if (!piece) return;
  piece.archived = true;
  piece.archivedAt = Date.now();
  if (completionNotes) piece.completionNotes = completionNotes;
  if (completionImage) piece.completionImage = completionImage;
  savePieces(pieces);
}

export function deletePiece(id: string): void {
  const pieces = loadPieces().filter((p) => p.id !== id);
  savePieces(pieces);
}

// ============ WISHLIST ============

const WISHLIST_KEY = "pot-tracker-wishlist";

function loadWishlist(): WishlistItem[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(WISHLIST_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function saveWishlist(items: WishlistItem[]): void {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
}

export function getWishlistItems(): WishlistItem[] {
  return loadWishlist();
}

export function addWishlistItem(
  item: Omit<WishlistItem, "id" | "createdAt" | "started">
): WishlistItem {
  const newItem: WishlistItem = {
    ...item,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    started: false,
  };
  const items = loadWishlist();
  items.push(newItem);
  saveWishlist(items);
  return newItem;
}

export function updateWishlistItem(id: string, updates: Partial<WishlistItem>): void {
  const items = loadWishlist();
  const item = items.find((i) => i.id === id);
  if (!item) return;
  Object.assign(item, updates);
  saveWishlist(items);
}

export function deleteWishlistItem(id: string): void {
  const items = loadWishlist().filter((i) => i.id !== id);
  saveWishlist(items);
}

// ============ CONTENT PROJECTS ============

const CONTENT_KEY = "pot-tracker-content";

export const DEFAULT_CONTENT_ITEMS: string[] = [
  "Throwing/forming video",
  "Raw clay photo",
  "Trimming video",
  "Leather hard photo",
  "Before bisque photo",
  "After bisque photo",
  "Glazing video",
  "Before glaze fire photo",
  "After glaze fire photo",
  "Lightbox final photos",
  "Detail/texture close-ups",
  "Process timelapse/reel",
];

function loadContentProjects(): ContentProject[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(CONTENT_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function saveContentProjects(projects: ContentProject[]): void {
  localStorage.setItem(CONTENT_KEY, JSON.stringify(projects));
}

export function getContentProjects(): ContentProject[] {
  return loadContentProjects();
}

export function addContentProject(pieceName: string): ContentProject {
  const project: ContentProject = {
    id: crypto.randomUUID(),
    pieceName,
    items: DEFAULT_CONTENT_ITEMS.map((label) => ({
      id: crypto.randomUUID(),
      label,
      completed: false,
    })),
    createdAt: Date.now(),
  };
  const projects = loadContentProjects();
  projects.push(project);
  saveContentProjects(projects);
  return project;
}

export function updateContentItem(
  projectId: string,
  itemId: string,
  updates: Partial<ContentItem>
): void {
  const projects = loadContentProjects();
  const project = projects.find((p) => p.id === projectId);
  if (!project) return;
  const item = project.items.find((i) => i.id === itemId);
  if (!item) return;
  Object.assign(item, updates);
  saveContentProjects(projects);
}

export function addContentItem(projectId: string, label: string): void {
  const projects = loadContentProjects();
  const project = projects.find((p) => p.id === projectId);
  if (!project) return;
  project.items.push({
    id: crypto.randomUUID(),
    label,
    completed: false,
  });
  saveContentProjects(projects);
}

export function deleteContentProject(id: string): void {
  const projects = loadContentProjects().filter((p) => p.id !== id);
  saveContentProjects(projects);
}

export function deleteContentItem(projectId: string, itemId: string): void {
  const projects = loadContentProjects();
  const project = projects.find((p) => p.id === projectId);
  if (!project) return;
  project.items = project.items.filter((i) => i.id !== itemId);
  saveContentProjects(projects);
}

"use client";

import { useEffect, useState } from "react";
import { ContentProject } from "@/lib/types";
import {
  getContentProjects,
  addContentProject,
  updateContentItem,
  addContentItem,
  deleteContentProject,
  deleteContentItem,
} from "@/lib/storage";

export default function Content() {
  const [projects, setProjects] = useState<ContentProject[]>([]);
  const [mounted, setMounted] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const [showNewProject, setShowNewProject] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [newItemLabel, setNewItemLabel] = useState("");
  const [addingItemToId, setAddingItemToId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const refreshProjects = () => {
    setProjects(
      getContentProjects().sort((a, b) => b.createdAt - a.createdAt)
    );
  };

  useEffect(() => {
    setMounted(true);
    refreshProjects();
  }, []);

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    const project = addContentProject(newProjectName.trim());
    setNewProjectName("");
    setShowNewProject(false);
    setExpandedId(project.id);
    refreshProjects();
  };

  const handleToggleItem = (projectId: string, itemId: string, completed: boolean) => {
    updateContentItem(projectId, itemId, { completed: !completed });
    refreshProjects();
  };

  const handleAddItem = (projectId: string) => {
    if (!newItemLabel.trim()) return;
    addContentItem(projectId, newItemLabel.trim());
    setNewItemLabel("");
    setAddingItemToId(null);
    refreshProjects();
  };

  const handleDeleteProject = (id: string) => {
    deleteContentProject(id);
    setDeleteConfirmId(null);
    refreshProjects();
  };

  const handleDeleteItem = (projectId: string, itemId: string) => {
    deleteContentItem(projectId, itemId);
    refreshProjects();
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-clay-light">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-earth">Create</h1>
        <p className="text-clay text-sm mt-1">
          {projects.length === 0
            ? "Track content creation for your pieces"
            : `${projects.length} content project${projects.length === 1 ? "" : "s"}`}
        </p>
      </header>

      {/* New project button / form */}
      {!showNewProject ? (
        <button
          onClick={() => setShowNewProject(true)}
          className="w-full flex items-center justify-center gap-2 bg-terracotta text-white py-3 rounded-xl font-medium hover:bg-terracotta-dark transition-colors mb-6"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New content project
        </button>
      ) : (
        <form onSubmit={handleCreateProject} className="bg-warm-white rounded-xl p-4 shadow-sm mb-6 space-y-3">
          <h3 className="font-semibold text-earth">New content project</h3>
          <div>
            <label className="block text-sm font-medium text-earth mb-1">
              Piece name *
            </label>
            <input
              type="text"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder="e.g. Morning Mug, Ramen Bowl..."
              required
              autoFocus
              className="w-full px-3 py-2 rounded-lg border border-clay-light/30 bg-cream text-earth placeholder:text-clay-light focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta text-sm"
            />
          </div>
          <p className="text-xs text-clay">
            A checklist of content to capture will be created automatically.
          </p>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={!newProjectName.trim()}
              className="flex-1 bg-terracotta text-white py-2.5 rounded-lg font-medium hover:bg-terracotta-dark transition-colors disabled:opacity-40"
            >
              Create
            </button>
            <button
              type="button"
              onClick={() => { setNewProjectName(""); setShowNewProject(false); }}
              className="flex-1 bg-clay-light/20 text-earth py-2.5 rounded-lg font-medium hover:bg-clay-light/30 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Empty state */}
      {projects.length === 0 && !showNewProject ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📷</div>
          <p className="text-clay mb-2">
            Track content you want to capture for each piece.
          </p>
          <p className="text-xs text-clay-light">
            Videos, photos, timelapses — never miss a content opportunity.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {projects.map((project) => {
            const isExpanded = expandedId === project.id;
            const completedCount = project.items.filter((i) => i.completed).length;
            const totalCount = project.items.length;
            const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

            return (
              <div key={project.id} className="bg-warm-white rounded-xl shadow-sm overflow-hidden">
                {/* Project header */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : project.id)}
                  className="w-full flex items-center gap-3 p-4 text-left"
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-earth">{project.pieceName}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-1.5 bg-clay-light/20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-terracotta rounded-full transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-clay shrink-0">
                        {completedCount}/{totalCount}
                      </span>
                    </div>
                  </div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className={`w-4 h-4 text-clay shrink-0 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="px-4 pb-4 space-y-1">
                    {project.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 py-2 group">
                        <button
                          onClick={() => handleToggleItem(project.id, item.id, item.completed)}
                          className={`w-5 h-5 rounded border-2 shrink-0 flex items-center justify-center transition-colors ${
                            item.completed
                              ? "bg-terracotta border-terracotta"
                              : "border-clay-light/40 hover:border-terracotta/50"
                          }`}
                        >
                          {item.completed && (
                            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3} className="w-3 h-3">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </button>
                        <span className={`text-sm flex-1 ${item.completed ? "text-clay-light line-through" : "text-earth"}`}>
                          {item.label}
                        </span>
                        <button
                          onClick={() => handleDeleteItem(project.id, item.id)}
                          className="text-clay-light/0 group-hover:text-clay-light hover:!text-red-warm transition-colors p-1"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}

                    {/* Add custom item */}
                    {addingItemToId === project.id ? (
                      <div className="flex items-center gap-2 pt-2">
                        <input
                          type="text"
                          value={newItemLabel}
                          onChange={(e) => setNewItemLabel(e.target.value)}
                          placeholder="e.g. Unboxing video"
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleAddItem(project.id);
                            if (e.key === "Escape") { setAddingItemToId(null); setNewItemLabel(""); }
                          }}
                          className="flex-1 px-2 py-1.5 rounded-lg border border-clay-light/30 bg-cream text-earth placeholder:text-clay-light focus:outline-none focus:ring-2 focus:ring-terracotta/30 text-sm"
                        />
                        <button
                          onClick={() => handleAddItem(project.id)}
                          className="text-terracotta text-sm font-medium px-2"
                        >
                          Add
                        </button>
                        <button
                          onClick={() => { setAddingItemToId(null); setNewItemLabel(""); }}
                          className="text-clay text-sm px-1"
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setAddingItemToId(project.id)}
                        className="flex items-center gap-1.5 text-xs text-clay hover:text-terracotta transition-colors pt-2"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                        Add custom item
                      </button>
                    )}

                    {/* Delete project */}
                    <div className="pt-3 mt-2 border-t border-clay-light/15">
                      {deleteConfirmId === project.id ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleDeleteProject(project.id)}
                            className="flex-1 bg-red-warm text-white py-1.5 rounded-lg text-xs font-medium"
                          >
                            Delete project
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(null)}
                            className="flex-1 bg-clay-light/20 text-earth py-1.5 rounded-lg text-xs font-medium"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setDeleteConfirmId(project.id)}
                          className="text-xs text-red-warm/50 hover:text-red-warm transition-colors"
                        >
                          Delete project
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

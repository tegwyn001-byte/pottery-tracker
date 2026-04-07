"use client";

import { useEffect, useState, useRef } from "react";
import { WishlistItem, FormType } from "@/lib/types";
import {
  getWishlistItems,
  addWishlistItem,
  updateWishlistItem,
  deleteWishlistItem,
} from "@/lib/storage";

const FORM_TYPES: { value: FormType; label: string; emoji: string }[] = [
  { value: "bowl", label: "Bowl", emoji: "🥣" },
  { value: "mug", label: "Mug", emoji: "☕" },
  { value: "plate", label: "Plate", emoji: "🍽️" },
  { value: "vase", label: "Vase", emoji: "🏺" },
  { value: "other", label: "Other", emoji: "🫙" },
];

export default function Plan() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [formType, setFormType] = useState<FormType>("bowl");
  const [clayType, setClayType] = useState("");
  const [glazes, setGlazes] = useState("");
  const [techniques, setTechniques] = useState("");
  const [madeFor, setMadeFor] = useState("");
  const [referenceImage, setReferenceImage] = useState<string | undefined>();
  const [imagePreview, setImagePreview] = useState<string | undefined>();
  const [sketchData, setSketchData] = useState<string | undefined>();

  // Sketch state
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showSketch, setShowSketch] = useState(false);
  const strokesRef = useRef<{ x: number; y: number }[][]>([]);
  const currentStrokeRef = useRef<{ x: number; y: number }[]>([]);

  const refreshItems = () => {
    setItems(
      getWishlistItems().sort((a, b) => b.createdAt - a.createdAt)
    );
  };

  useEffect(() => {
    setMounted(true);
    refreshItems();
  }, []);

  const resetForm = () => {
    setName("");
    setDescription("");
    setFormType("bowl");
    setClayType("");
    setGlazes("");
    setTechniques("");
    setMadeFor("");
    setReferenceImage(undefined);
    setImagePreview(undefined);
    setSketchData(undefined);
    setShowSketch(false);
    strokesRef.current = [];
    currentStrokeRef.current = [];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Save sketch if canvas has content
    let finalSketch = sketchData;
    if (showSketch && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        const imageData = ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height);
        const hasContent = imageData.data.some((val, i) => i % 4 === 3 && val > 0);
        if (hasContent) {
          finalSketch = canvasRef.current.toDataURL("image/png");
        }
      }
    }

    addWishlistItem({
      name: name.trim(),
      description: description.trim(),
      formType,
      clayType: clayType.trim() || undefined,
      glazes: glazes.trim() || undefined,
      techniques: techniques.trim() || undefined,
      madeFor: madeFor.trim() || undefined,
      referenceImage,
      sketchData: finalSketch,
    });
    resetForm();
    setShowForm(false);
    refreshItems();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxSize = 800;
        let width = img.width;
        let height = img.height;
        if (width > height && width > maxSize) {
          height = (height * maxSize) / width;
          width = maxSize;
        } else if (height > maxSize) {
          width = (width * maxSize) / height;
          height = maxSize;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.7);
        setReferenceImage(dataUrl);
        setImagePreview(dataUrl);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Sketch drawing handlers
  const getCanvasPos = (e: React.TouchEvent | React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if ("touches" in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: ((e as React.MouseEvent).clientX - rect.left) * scaleX,
      y: ((e as React.MouseEvent).clientY - rect.top) * scaleY,
    };
  };

  const startDraw = (e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    setIsDrawing(true);
    const pos = getCanvasPos(e);
    currentStrokeRef.current = [pos];
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    }
  };

  const draw = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDrawing) return;
    e.preventDefault();
    const pos = getCanvasPos(e);
    currentStrokeRef.current.push(pos);
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) {
      ctx.strokeStyle = "#5c4a3a";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }
  };

  const endDraw = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    if (currentStrokeRef.current.length > 0) {
      strokesRef.current.push([...currentStrokeRef.current]);
      currentStrokeRef.current = [];
    }
  };

  const undoStroke = () => {
    strokesRef.current.pop();
    redrawCanvas();
  };

  const clearCanvas = () => {
    strokesRef.current = [];
    redrawCanvas();
  };

  const redrawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#5c4a3a";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const stroke of strokesRef.current) {
      if (stroke.length === 0) continue;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);
      for (let i = 1; i < stroke.length; i++) {
        ctx.lineTo(stroke[i].x, stroke[i].y);
      }
      ctx.stroke();
    }
  };

  const handleDelete = (id: string) => {
    deleteWishlistItem(id);
    setDeleteConfirmId(null);
    refreshItems();
  };

  const handleMarkStarted = (id: string) => {
    updateWishlistItem(id, { started: true });
    refreshItems();
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-clay-light">Loading...</div>
      </div>
    );
  }

  const formEmoji = FORM_TYPES.find((f) => f.value === formType)?.emoji || "🫙";

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-earth">Plan</h1>
        <p className="text-clay text-sm mt-1">
          {items.length === 0
            ? "Dream up your next pieces"
            : `${items.length} idea${items.length === 1 ? "" : "s"} on your wishlist`}
        </p>
      </header>

      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="w-full flex items-center justify-center gap-2 bg-terracotta text-white py-3 rounded-xl font-medium hover:bg-terracotta-dark transition-colors mb-6"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add an idea
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="bg-warm-white rounded-xl p-4 shadow-sm mb-6 space-y-4">
          <h3 className="font-semibold text-earth">New idea</h3>

          <div>
            <label className="block text-sm font-medium text-earth mb-1">What do you want to make? *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ramen bowl for Dad"
              required
              className="w-full px-3 py-2 rounded-lg border border-clay-light/30 bg-cream text-earth placeholder:text-clay-light focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta text-sm"
            />
          </div>

          {/* Form type */}
          <div>
            <label className="block text-sm font-medium text-earth mb-1">Type</label>
            <div className="flex gap-2">
              {FORM_TYPES.map((ft) => (
                <button
                  key={ft.value}
                  type="button"
                  onClick={() => setFormType(ft.value)}
                  className={`flex-1 flex flex-col items-center gap-0.5 py-2 rounded-lg border transition-all text-xs ${
                    formType === ft.value
                      ? "border-terracotta bg-terracotta/5"
                      : "border-clay-light/20 hover:border-clay-light/40"
                  }`}
                >
                  <span className="text-lg">{ft.emoji}</span>
                  <span>{ft.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-earth mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your vision..."
              rows={2}
              className="w-full px-3 py-2 rounded-lg border border-clay-light/30 bg-cream text-earth placeholder:text-clay-light focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta resize-none text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-earth mb-1">Made for</label>
              <input
                type="text"
                value={madeFor}
                onChange={(e) => setMadeFor(e.target.value)}
                placeholder="e.g. Gift for Mum"
                className="w-full px-3 py-2 rounded-lg border border-clay-light/30 bg-cream text-earth placeholder:text-clay-light focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-earth mb-1">Clay type</label>
              <input
                type="text"
                value={clayType}
                onChange={(e) => setClayType(e.target.value)}
                placeholder="e.g. Stoneware"
                className="w-full px-3 py-2 rounded-lg border border-clay-light/30 bg-cream text-earth placeholder:text-clay-light focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-earth mb-1">Glazes / finishes</label>
            <input
              type="text"
              value={glazes}
              onChange={(e) => setGlazes(e.target.value)}
              placeholder="e.g. Satin white with iron oxide wash"
              className="w-full px-3 py-2 rounded-lg border border-clay-light/30 bg-cream text-earth placeholder:text-clay-light focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-earth mb-1">Techniques</label>
            <input
              type="text"
              value={techniques}
              onChange={(e) => setTechniques(e.target.value)}
              placeholder="e.g. Wheel thrown, chattering texture"
              className="w-full px-3 py-2 rounded-lg border border-clay-light/30 bg-cream text-earth placeholder:text-clay-light focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta text-sm"
            />
          </div>

          {/* Reference image */}
          <div>
            <label className="block text-sm font-medium text-earth mb-1">Reference image</label>
            {imagePreview ? (
              <div className="relative">
                <img src={imagePreview} alt="Reference" className="w-full rounded-lg object-cover max-h-40" />
                <button
                  type="button"
                  onClick={() => { setReferenceImage(undefined); setImagePreview(undefined); }}
                  className="absolute top-2 right-2 bg-earth/70 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs hover:bg-earth/90"
                >
                  ✕
                </button>
              </div>
            ) : (
              <label className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-clay-light/30 rounded-lg cursor-pointer hover:border-terracotta/30 transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5 text-clay-light">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                </svg>
                <span className="text-sm text-clay">Upload a reference photo</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
          </div>

          {/* Sketch pad */}
          <div>
            {!showSketch ? (
              <button
                type="button"
                onClick={() => setShowSketch(true)}
                className="flex items-center gap-2 text-sm text-clay hover:text-earth transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487z" />
                </svg>
                Draw a sketch
              </button>
            ) : (
              <div>
                <label className="block text-sm font-medium text-earth mb-1">Sketch</label>
                <canvas
                  ref={canvasRef}
                  width={600}
                  height={400}
                  className="w-full rounded-lg border border-clay-light/30 bg-white touch-none"
                  style={{ aspectRatio: "3/2" }}
                  onMouseDown={startDraw}
                  onMouseMove={draw}
                  onMouseUp={endDraw}
                  onMouseLeave={endDraw}
                  onTouchStart={startDraw}
                  onTouchMove={draw}
                  onTouchEnd={endDraw}
                />
                <div className="flex gap-2 mt-2">
                  <button type="button" onClick={undoStroke} className="text-xs text-clay hover:text-earth transition-colors">
                    Undo
                  </button>
                  <button type="button" onClick={clearCanvas} className="text-xs text-clay hover:text-earth transition-colors">
                    Clear
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={!name.trim()}
              className="flex-1 bg-terracotta text-white py-3 rounded-lg font-medium hover:bg-terracotta-dark transition-colors disabled:opacity-40"
            >
              Save idea
            </button>
            <button
              type="button"
              onClick={() => { resetForm(); setShowForm(false); }}
              className="flex-1 bg-clay-light/20 text-earth py-3 rounded-lg font-medium hover:bg-clay-light/30 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Wishlist items */}
      {items.length === 0 && !showForm ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">✨</div>
          <p className="text-clay">
            Plan your dream pieces here — what you want to make, how, and for who.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const emoji = FORM_TYPES.find((f) => f.value === item.formType)?.emoji || "🫙";
            const isExpanded = expandedId === item.id;

            return (
              <div key={item.id} className={`bg-warm-white rounded-xl shadow-sm overflow-hidden ${item.started ? "opacity-60" : ""}`}>
                <button
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="w-full flex items-center gap-3 p-4 text-left"
                >
                  <span className="text-xl shrink-0">{emoji}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-semibold text-earth ${item.started ? "line-through" : ""}`}>
                      {item.name}
                    </h3>
                    {item.madeFor && (
                      <p className="text-xs text-clay truncate">For: {item.madeFor}</p>
                    )}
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

                {isExpanded && (
                  <div className="px-4 pb-4 space-y-3">
                    {item.description && (
                      <p className="text-sm text-clay">{item.description}</p>
                    )}

                    {(item.clayType || item.glazes || item.techniques) && (
                      <div className="space-y-1">
                        {item.clayType && (
                          <p className="text-xs text-clay"><span className="font-medium text-earth">Clay:</span> {item.clayType}</p>
                        )}
                        {item.glazes && (
                          <p className="text-xs text-clay"><span className="font-medium text-earth">Glaze:</span> {item.glazes}</p>
                        )}
                        {item.techniques && (
                          <p className="text-xs text-clay"><span className="font-medium text-earth">Technique:</span> {item.techniques}</p>
                        )}
                      </div>
                    )}

                    {item.referenceImage && (
                      <img src={item.referenceImage} alt="Reference" className="w-full rounded-lg object-cover max-h-48" />
                    )}

                    {item.sketchData && (
                      <img src={item.sketchData} alt="Sketch" className="w-full rounded-lg bg-white max-h-48 object-contain" />
                    )}

                    <div className="flex gap-2 pt-2">
                      {!item.started && (
                        <button
                          onClick={() => handleMarkStarted(item.id)}
                          className="flex-1 bg-terracotta/10 text-terracotta py-2 rounded-lg text-xs font-medium hover:bg-terracotta/20 transition-colors"
                        >
                          Mark as started
                        </button>
                      )}
                      {deleteConfirmId === item.id ? (
                        <div className="flex-1 flex gap-2">
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="flex-1 bg-red-warm text-white py-2 rounded-lg text-xs font-medium"
                          >
                            Delete
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(null)}
                            className="flex-1 bg-clay-light/20 text-earth py-2 rounded-lg text-xs font-medium"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setDeleteConfirmId(item.id)}
                          className="text-xs text-red-warm/50 hover:text-red-warm transition-colors py-2 px-3"
                        >
                          Remove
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

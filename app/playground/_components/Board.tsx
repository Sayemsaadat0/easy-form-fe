'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Hand, MousePointer2, Minus, Plus, Trash2, Type } from 'lucide-react';
import { cn } from 'cn';
import { Button } from '@/components/ui/button';

type Tool = 'select' | 'text' | 'hand';
type Viewport = { x: number; y: number; scale: number };
type TextItem = { id: string; x: number; y: number; text: string };

const STORAGE_KEY = 'playground-board-v1';
const MIN_SCALE = 0.1;
const MAX_SCALE = 4;
const ZOOM_STEP = 1.2;
const GRID = 24;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function loadBoard(): { items: TextItem[]; viewport: Viewport } {
  const fallback = { items: [], viewport: { x: 0, y: 0, scale: 1 } };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

export default function Board() {
  const [initial] = useState(loadBoard);
  const [items, setItems] = useState<TextItem[]>(initial.items);
  const [viewport, setViewport] = useState<Viewport>(initial.viewport);
  const [tool, setTool] = useState<Tool>('select');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [panning, setPanning] = useState(false);
  const [spaceDown, setSpaceDown] = useState(false);

  const surfaceRef = useRef<HTMLDivElement>(null);
  const drag = useRef<
    | { kind: 'pan'; startX: number; startY: number; vx: number; vy: number }
    | { kind: 'item'; id: string; startX: number; startY: number; ix: number; iy: number }
    | null
  >(null);

  // Persist (debounced) so dragging/typing doesn't hammer storage.
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, viewport }));
      } catch {
        /* storage unavailable or full: board still works in memory */
      }
    }, 300);
    return () => clearTimeout(t);
  }, [items, viewport]);

  const toWorld = useCallback(
    (clientX: number, clientY: number) => {
      const rect = surfaceRef.current!.getBoundingClientRect();
      return {
        x: (clientX - rect.left - viewport.x) / viewport.scale,
        y: (clientY - rect.top - viewport.y) / viewport.scale,
      };
    },
    [viewport],
  );

  const zoomAt = useCallback((factor: number, sx: number, sy: number) => {
    setViewport((v) => {
      const scale = clamp(v.scale * factor, MIN_SCALE, MAX_SCALE);
      const ratio = scale / v.scale;
      return { scale, x: sx - (sx - v.x) * ratio, y: sy - (sy - v.y) * ratio };
    });
  }, []);

  const zoomFromCenter = (factor: number) => {
    const rect = surfaceRef.current!.getBoundingClientRect();
    zoomAt(factor, rect.width / 2, rect.height / 2);
  };

  // Wheel: ctrl/cmd (and trackpad pinch) zooms to cursor, plain wheel pans.
  // Needs a non-passive native listener to call preventDefault.
  useEffect(() => {
    const el = surfaceRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) {
        zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX - rect.left, e.clientY - rect.top);
      } else {
        setViewport((v) => ({ ...v, x: v.x - e.deltaX, y: v.y - e.deltaY }));
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [zoomAt]);

  const deleteItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setSelectedId(null);
    setEditingId(null);
  }, []);

  // Keyboard shortcuts (ignored while typing in a text item).
  useEffect(() => {
    const isTyping = () => document.activeElement instanceof HTMLTextAreaElement;
    const onKeyDown = (e: KeyboardEvent) => {
      if (isTyping()) {
        if (e.key === 'Escape') (document.activeElement as HTMLElement).blur();
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setSpaceDown(true);
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        deleteItem(selectedId);
      } else if (e.key === 'v') setTool('select');
      else if (e.key === 't') setTool('text');
      else if (e.key === 'h') setTool('hand');
      else if ((e.ctrlKey || e.metaKey) && (e.key === '=' || e.key === '+')) {
        e.preventDefault();
        zoomFromCenter(ZOOM_STEP);
      } else if ((e.ctrlKey || e.metaKey) && e.key === '-') {
        e.preventDefault();
        zoomFromCenter(1 / ZOOM_STEP);
      } else if ((e.ctrlKey || e.metaKey) && e.key === '0') {
        e.preventDefault();
        setViewport((v) => ({ ...v, scale: 1 }));
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') setSpaceDown(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, deleteItem]);

  const addText = (clientX: number, clientY: number) => {
    const { x, y } = toWorld(clientX, clientY);
    const id = crypto.randomUUID();
    setItems((prev) => [...prev, { id, x, y, text: '' }]);
    setSelectedId(id);
    setEditingId(id);
    setTool('select');
  };

  const handPanning = tool === 'hand' || spaceDown;

  const onSurfacePointerDown = (e: React.PointerEvent) => {
    if (e.button === 1 || (e.button === 0 && handPanning)) {
      e.preventDefault();
    } else if (e.button !== 0) {
      return;
    } else if (tool === 'text') {
      addText(e.clientX, e.clientY);
      return;
    } else {
      setSelectedId(null);
      setEditingId(null);
      (document.activeElement as HTMLElement | null)?.blur();
    }
    // Empty-canvas drag pans (Miro-style).
    drag.current = {
      kind: 'pan',
      startX: e.clientX,
      startY: e.clientY,
      vx: viewport.x,
      vy: viewport.y,
    };
    setPanning(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onItemPointerDown = (e: React.PointerEvent, item: TextItem) => {
    if (e.button !== 0 || handPanning) return; // let the surface pan
    e.stopPropagation();
    setSelectedId(item.id);
    if (editingId === item.id) return; // normal caret behavior while editing
    setEditingId(null);
    drag.current = {
      kind: 'item',
      id: item.id,
      startX: e.clientX,
      startY: e.clientY,
      ix: item.x,
      iy: item.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (d.kind === 'pan') {
      setViewport((v) => ({ ...v, x: d.vx + dx, y: d.vy + dy }));
    } else {
      setItems((prev) =>
        prev.map((i) =>
          i.id === d.id
            ? { ...i, x: d.ix + dx / viewport.scale, y: d.iy + dy / viewport.scale }
            : i,
        ),
      );
    }
  };

  const endDrag = () => {
    drag.current = null;
    setPanning(false);
  };

  const finishEditing = (id: string) => {
    setEditingId((cur) => (cur === id ? null : cur));
    // Drop items left empty.
    setItems((prev) => prev.filter((i) => i.id !== id || i.text.trim() !== ''));
  };

  const percent = Math.round(viewport.scale * 100);
  const cursor = panning
    ? 'cursor-grabbing'
    : handPanning
      ? 'cursor-grab'
      : tool === 'text'
        ? 'cursor-text'
        : 'cursor-default';

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-gray-50 select-none">
      <div
        ref={surfaceRef}
        role="application"
        aria-label="Whiteboard canvas"
        className={cn('absolute inset-0 touch-none', cursor)}
        style={{
          backgroundImage: 'radial-gradient(circle, var(--color-border) 1.2px, transparent 1.2px)',
          backgroundSize: `${GRID * viewport.scale}px ${GRID * viewport.scale}px`,
          backgroundPosition: `${viewport.x}px ${viewport.y}px`,
        }}
        onPointerDown={onSurfacePointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={(e) => {
          if (e.target === e.currentTarget) addText(e.clientX, e.clientY);
        }}
      >
        <div
          className="absolute top-0 left-0 origin-top-left will-change-transform"
          style={{
            transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.scale})`,
          }}
        >
          {items.map((item) => {
            const selected = item.id === selectedId;
            const editing = item.id === editingId;
            return (
              <div
                key={item.id}
                className={cn(
                  'absolute min-w-[40px] rounded-md px-2 py-1 text-xl leading-snug text-foreground outline-2 outline-offset-2',
                  selected ? 'outline-primary' : 'outline-transparent',
                  editing ? 'cursor-text' : handPanning ? '' : 'cursor-move',
                )}
                style={{ left: item.x, top: item.y }}
                onPointerDown={(e) => onItemPointerDown(e, item)}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  setEditingId(item.id);
                }}
              >
                {editing ? (
                  <div className="grid">
                    {/* Hidden replica sizes the grid cell so the textarea grows with its text. */}
                    <span
                      aria-hidden
                      className="invisible col-start-1 row-start-1 min-w-[1ch] whitespace-pre-wrap"
                    >
                      {item.text + ' '}
                    </span>
                    <textarea
                      autoFocus
                      aria-label="Text"
                      value={item.text}
                      rows={1}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((i) => (i.id === item.id ? { ...i, text: e.target.value } : i)),
                        )
                      }
                      onBlur={() => finishEditing(item.id)}
                      className="col-start-1 row-start-1 w-full resize-none overflow-hidden bg-transparent p-0 text-xl leading-snug outline-none"
                    />
                  </div>
                ) : (
                  <span className="block whitespace-pre-wrap">{item.text}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {items.length === 0 && (
        <p className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-sm text-muted-foreground">
          Double-click anywhere or pick the text tool to add text.
          <br />
          Scroll to pan, Ctrl/⌘ + scroll to zoom.
        </p>
      )}

      {/* Tool palette */}
      <div
        role="toolbar"
        aria-label="Tools"
        className="absolute top-1/2 left-4 flex -translate-y-1/2 flex-col gap-1 rounded-xl border bg-background p-1.5 shadow-md"
      >
        {(
          [
            ['select', MousePointer2, 'Select (V)'],
            ['text', Type, 'Text (T)'],
            ['hand', Hand, 'Pan (H or hold Space)'],
          ] as const
        ).map(([id, Icon, label]) => (
          <Button
            key={id}
            size="icon"
            variant={tool === id ? 'default' : 'ghost'}
            aria-label={label}
            aria-pressed={tool === id}
            title={label}
            onClick={() => setTool(id)}
          >
            <Icon />
          </Button>
        ))}
        <Button
          size="icon"
          variant="ghost"
          aria-label="Delete selected (Del)"
          title="Delete selected (Del)"
          disabled={!selectedId}
          onClick={() => selectedId && deleteItem(selectedId)}
        >
          <Trash2 />
        </Button>
      </div>

      {/* Zoom controls */}
      <div
        role="group"
        aria-label="Zoom"
        className="absolute right-4 bottom-4 flex items-center gap-1 rounded-xl border bg-background p-1.5 shadow-md"
      >
        <Button
          size="icon"
          variant="ghost"
          aria-label="Zoom out"
          title="Zoom out (Ctrl/⌘ -)"
          disabled={viewport.scale <= MIN_SCALE}
          onClick={() => zoomFromCenter(1 / ZOOM_STEP)}
        >
          <Minus />
        </Button>
        <Button
          variant="ghost"
          className="w-14 tabular-nums"
          aria-label="Reset zoom to 100%"
          title="Reset zoom (Ctrl/⌘ 0)"
          onClick={() => setViewport((v) => ({ ...v, scale: 1 }))}
        >
          {percent}%
        </Button>
        <Button
          size="icon"
          variant="ghost"
          aria-label="Zoom in"
          title="Zoom in (Ctrl/⌘ +)"
          disabled={viewport.scale >= MAX_SCALE}
          onClick={() => zoomFromCenter(ZOOM_STEP)}
        >
          <Plus />
        </Button>
      </div>
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import {
  Undo2,
  Redo2,
  Code2,
  Trash2,
  Sparkles,
  PanelRight,
  ChevronDown,
} from 'lucide-react';
import { ARENA_PRESETS, ArenaPresetMeta } from '../utils/mapGenerators';

interface TopBarProps {
  volumeCount: number;
  canUndo: boolean;
  canRedo: boolean;
  lastUndoLabel?: string;
  lastRedoLabel?: string;
  hudCollapsed: boolean;
  inspectorOpen: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onClearMap: () => void;
  onLoadPreset: (preset: ArenaPresetMeta) => void;
  onToggleInspector: () => void;
  onToggleHud: () => void;
  onOpenJsonModal: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  volumeCount,
  canUndo,
  canRedo,
  lastUndoLabel,
  lastRedoLabel,
  hudCollapsed,
  inspectorOpen,
  onUndo,
  onRedo,
  onClearMap,
  onLoadPreset,
  onToggleInspector,
  onToggleHud,
  onOpenJsonModal,
}) => {
  const [arenaMenuOpen, setArenaMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!arenaMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setArenaMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setArenaMenuOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [arenaMenuOpen]);

  return (
    <header className="pointer-events-auto relative z-30 flex h-13 w-full items-center justify-between gap-6 border-b border-white/10 bg-[#13161e]/95 px-5">
      {/* Zone 1: Single-element brand wordmark */}
      <div className="flex items-center gap-4 shrink-0">
        <span className="text-base font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0">
          VolumeForge
        </span>
        <span className="hidden sm:inline text-xs text-slate-400 font-mono-tabular whitespace-nowrap">
          {volumeCount} {volumeCount === 1 ? 'volume' : 'volumes'} · Unit -1..1
        </span>
      </div>

      {/* Zone 2: Concise workspace links & history actions */}
      <nav className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          title={canUndo && lastUndoLabel ? `Undo: ${lastUndoLabel} (Ctrl+Z)` : 'Undo (Ctrl+Z)'}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/8 disabled:opacity-35 disabled:pointer-events-none whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Undo2 className="h-3.5 w-3.5" />
          <span>Undo</span>
        </button>

        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          title={canRedo && lastRedoLabel ? `Redo: ${lastRedoLabel} (Ctrl+Y)` : 'Redo (Ctrl+Y)'}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/8 disabled:opacity-35 disabled:pointer-events-none whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Redo2 className="h-3.5 w-3.5" />
          <span>Redo</span>
        </button>

        <span className="hidden md:inline-block h-4 w-px bg-white/10" aria-hidden="true" />

        {/* Sample Arenas Dropdown */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setArenaMenuOpen((o) => !o)}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              arenaMenuOpen
                ? 'bg-white/12 text-white'
                : 'text-slate-200 hover:bg-white/8 hover:text-white'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>Sample Arenas</span>
            <ChevronDown className="h-3 w-3 text-slate-400" />
          </button>

          {arenaMenuOpen && (
            <div className="absolute left-0 top-full mt-1.5 w-72 rounded-lg border border-white/12 bg-[#161a24] p-1.5 shadow-2xl z-50">
              {ARENA_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    onLoadPreset(preset);
                    setArenaMenuOpen(false);
                  }}
                  className="flex w-full flex-col rounded-md px-3 py-2 text-left transition-colors hover:bg-white/8 cursor-pointer"
                >
                  <span className="text-xs font-semibold text-slate-100">{preset.name}</span>
                  <span className="mt-0.5 text-[11px] text-slate-400 leading-snug">
                    {preset.description}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onClearMap}
          disabled={volumeCount === 0}
          className="hidden sm:inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-rose-500/15 hover:text-rose-200 disabled:opacity-35 disabled:pointer-events-none whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Clear</span>
        </button>

        <button
          type="button"
          onClick={onToggleInspector}
          title="Toggle Transform & History Panel"
          className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            inspectorOpen
              ? 'bg-white/10 text-white'
              : 'text-slate-300 hover:bg-white/8 hover:text-white'
          }`}
        >
          <PanelRight className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">Inspector</span>
        </button>

        <button
          type="button"
          onClick={onToggleHud}
          title="Toggle Dock (H)"
          className="hidden xl:inline-flex items-center rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:bg-white/8 hover:text-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {hudCollapsed ? 'Show Dock' : 'Hide Dock'}
        </button>
      </nav>

      {/* Zone 3: Single primary action */}
      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onOpenJsonModal}
          className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Code2 className="h-3.5 w-3.5" />
          <span>Export JSON</span>
        </button>
      </div>
    </header>
  );
};

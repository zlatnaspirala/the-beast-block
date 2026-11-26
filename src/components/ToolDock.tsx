import React from 'react';
import {
  MousePointerClick,
  Paintbrush,
  Sparkles,
  Move,
  Eraser,
  RotateCw,
  Maximize2,
  Grid3x3,
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
} from 'lucide-react';
import { CameraPreset, DrawMode, GizmoMode, SnapStep } from '../types/volume';

interface ToolDockProps {
  drawMode: DrawMode;
  gizmoMode: GizmoMode;
  snapStep: SnapStep;
  showGrid: boolean;
  collapsed: boolean;
  hoverDrawPaused: boolean;
  onChangeDrawMode: (mode: DrawMode) => void;
  onChangeGizmoMode: (mode: GizmoMode) => void;
  onChangeSnapStep: (step: SnapStep) => void;
  onToggleGrid: () => void;
  onSelectCameraPreset: (preset: CameraPreset) => void;
  onToggleCollapse: () => void;
  onToggleHoverPause: () => void;
}

const DRAW_MODES: Array<{ id: DrawMode; label: string; hint: string; icon: React.ReactNode }> = [
  {
    id: 'click',
    label: 'Click',
    hint: 'Click ground or cube face to place',
    icon: <MousePointerClick className="h-3.5 w-3.5" />,
  },
  {
    id: 'drag',
    label: 'Drag Draw',
    hint: 'Hold left mouse & move to paint cubes',
    icon: <Paintbrush className="h-3.5 w-3.5" />,
  },
  {
    id: 'hover',
    label: 'Move Draw',
    hint: 'Move mouse over grid to paint (Space to pause)',
    icon: <Sparkles className="h-3.5 w-3.5" />,
  },
  {
    id: 'select',
    label: 'Transform',
    hint: 'Click cube to select & move/rotate/scale',
    icon: <Move className="h-3.5 w-3.5" />,
  },
  {
    id: 'erase',
    label: 'Erase',
    hint: 'Click cube to remove',
    icon: <Eraser className="h-3.5 w-3.5" />,
  },
];

const SNAP_STEPS: Array<{ value: SnapStep; label: string }> = [
  { value: 0, label: 'Free' },
  { value: 0.25, label: '0.25' },
  { value: 0.5, label: '0.5' },
  { value: 1, label: '1' },
  { value: 2, label: '2' },
];

const CAMERA_PRESETS: Array<{ id: CameraPreset; label: string }> = [
  { id: 'perspective', label: 'Persp' },
  { id: 'top', label: 'Top' },
  { id: 'front', label: 'Front' },
  { id: 'iso', label: 'Iso' },
];

export const ToolDock: React.FC<ToolDockProps> = ({
  drawMode,
  gizmoMode,
  snapStep,
  showGrid,
  collapsed,
  hoverDrawPaused,
  onChangeDrawMode,
  onChangeGizmoMode,
  onChangeSnapStep,
  onToggleGrid,
  onSelectCameraPreset,
  onToggleCollapse,
  onToggleHoverPause,
}) => {
  return (
    <div
      className="pointer-events-none fixed bottom-4 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center transition-transform duration-200 ease-out"
      style={{
        transform: collapsed ? 'translate(-50%, calc(100% - 28px))' : 'translate(-50%, 0)',
        maxWidth: 'min(980px, 95vw)',
      }}
    >
      {/* Collapse Handle */}
      <button
        type="button"
        onClick={onToggleCollapse}
        className="pointer-events-auto inline-flex items-center gap-1.5 rounded-t-md border border-b-0 border-white/10 bg-[#151922]/95 px-3 py-1 text-[11px] font-medium text-slate-300 hover:text-white cursor-pointer whitespace-nowrap"
      >
        {collapsed ? (
          <>
            <ChevronUp className="h-3 w-3" />
            <span>Show Controls</span>
          </>
        ) : (
          <>
            <ChevronDown className="h-3 w-3" />
            <span>Hide Controls</span>
          </>
        )}
      </button>

      {/* Main Unified Dock */}
      <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#151922]/95 p-2 shadow-2xl">
        {/* Draw & Tool Mode */}
        <div className="flex items-center gap-1 rounded-md bg-[#0e1015] p-1">
          {DRAW_MODES.map((m) => {
            const active = drawMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                title={m.hint}
                onClick={() => onChangeDrawMode(m.id)}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? m.id === 'erase'
                      ? 'bg-rose-500/20 text-rose-200'
                      : 'bg-amber-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:bg-white/6 hover:text-white'
                }`}
              >
                {m.icon}
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* Pause / Resume toggle when Move Draw is active */}
        {drawMode === 'hover' && (
          <button
            type="button"
            onClick={onToggleHoverPause}
            title="Pause/Resume Move Draw (Space)"
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              hoverDrawPaused
                ? 'border-amber-500/40 bg-amber-500/15 text-amber-200'
                : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
            }`}
          >
            {hoverDrawPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{hoverDrawPaused ? 'Paused (Space)' : 'Drawing (Space)'}</span>
          </button>
        )}

        {/* Gizmo mode when Transform/Select is active */}
        {drawMode === 'select' && (
          <div className="flex items-center gap-1 rounded-md bg-[#0e1015] p-1">
            <button
              type="button"
              onClick={() => onChangeGizmoMode('translate')}
              title="Move (G)"
              className={`inline-flex items-center gap-1 rounded px-2 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                gizmoMode === 'translate'
                  ? 'bg-white/15 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Move className="h-3.5 w-3.5" />
              <span>Move</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeGizmoMode('rotate')}
              title="Rotate (R)"
              className={`inline-flex items-center gap-1 rounded px-2 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                gizmoMode === 'rotate'
                  ? 'bg-white/15 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span>Rotate</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeGizmoMode('scale')}
              title="Scale (S)"
              className={`inline-flex items-center gap-1 rounded px-2 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                gizmoMode === 'scale'
                  ? 'bg-white/15 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Scale</span>
            </button>
          </div>
        )}

        {/* Grid & Snap Step */}
        <div className="flex items-center gap-1 rounded-md bg-[#0e1015] p-1">
          <button
            type="button"
            onClick={onToggleGrid}
            title="Toggle Ground Grid"
            className={`inline-flex items-center gap-1 rounded px-2 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              showGrid ? 'bg-white/12 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Grid3x3 className="h-3.5 w-3.5" />
            <span>Grid</span>
          </button>
          <span className="px-1 text-[11px] text-slate-500 whitespace-nowrap">Snap</span>
          {SNAP_STEPS.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => onChangeSnapStep(s.value)}
              className={`rounded px-2 py-1.5 text-xs font-mono-tabular transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                snapStep === s.value
                  ? 'bg-white/15 text-amber-300 font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Camera Presets */}
        <div className="flex items-center gap-1 rounded-md bg-[#0e1015] p-1">
          {CAMERA_PRESETS.map((cam) => (
            <button
              key={cam.id}
              type="button"
              onClick={() => onSelectCameraPreset(cam.id)}
              className="rounded px-2 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              {cam.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

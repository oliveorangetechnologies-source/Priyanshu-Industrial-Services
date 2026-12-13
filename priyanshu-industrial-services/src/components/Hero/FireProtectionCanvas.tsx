import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Pause, Play, RotateCw } from 'lucide-react';
import { ASSET_IMAGES } from '../../data/company';
import {
  mountFireProtectionScene,
  type CameraPresetId,
  type FireProtectionSceneController,
} from './FireProtectionScene';

const PRESET_OPTIONS: { id: CameraPresetId; label: string; spec: string }[] = [
  {
    id: 'overview',
    label: 'System Overview',
    spec: 'DN150 Main Fire Water Header · Deluge Riser · Overhead Sprinkler Loop',
  },
  {
    id: 'deluge',
    label: 'Deluge Riser',
    spec: 'Flanged Deluge Valve Body · Calibrated Bourdon Gauge · Stainless Trim',
  },
  {
    id: 'valves',
    label: 'Landing Valves',
    spec: 'Dual Brushed-Brass 63mm Instantaneous Landing Valves & Handwheels',
  },
  {
    id: 'sprinkler',
    label: 'Sprinkler Loop',
    spec: 'Overhead Distribution Piping with Pendant Thermal-Bulb Sprinkler Heads',
  },
];

export default function FireProtectionCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<FireProtectionSceneController | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('overview');
  const [paused, setPaused] = useState(false);
  const [dockOpen, setDockOpen] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const el = mountRef.current;
    if (!el || webglFailed) return;

    try {
      const controller = mountFireProtectionScene(el, () => {
        setWebglFailed(true);
      });
      controllerRef.current = controller;
      return () => {
        controller.dispose();
        controllerRef.current = null;
      };
    } catch {
      setWebglFailed(true);
    }
  }, [webglFailed]);

  const handleSelectPreset = (preset: CameraPresetId) => {
    setActivePreset(preset);
    controllerRef.current?.setPreset(preset);
  };

  const handleTogglePause = () => {
    setPaused((prev) => {
      const next = !prev;
      controllerRef.current?.setPaused(next);
      return next;
    });
  };

  const activeSpec =
    PRESET_OPTIONS.find((opt) => opt.id === activePreset)?.spec || PRESET_OPTIONS[0].spec;

  if (webglFailed) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#101C2C]">
        <img
          src={ASSET_IMAGES.heroFallback}
          alt="Industrial fire hydrant riser, deluge valve manifold, pressure gauge and sprinkler system"
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#101C2C] select-none">
      {/* Dedicated empty ref container isolated from React HUD state */}
      <div
        ref={mountRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D model of industrial fire hydrant riser, deluge valve, brass landing valves and overhead sprinkler piping"
        role="img"
      />

      {/* Minimal collapsible bottom inspection dock (no backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex flex-col items-center px-3">
        <button
          type="button"
          onClick={() => setDockOpen((prev) => !prev)}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#0B1522] px-3 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
          aria-expanded={dockOpen}
        >
          <RotateCw className="h-3 w-3 text-[#F36B21]" aria-hidden="true" />
          <span>{dockOpen ? 'Hide Controls' : 'Inspect 3D Assembly'}</span>
          {dockOpen ? (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>

        {dockOpen && (
          <div className="pointer-events-auto max-w-full rounded-sm border border-white/15 bg-[#0B1522]/96 px-2 py-2">
            <div
              className="flex flex-wrap items-center justify-center gap-1"
              role="group"
              aria-label="3D inspection viewpoints"
            >
              {PRESET_OPTIONS.map((opt) => {
                const isActive = activePreset === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectPreset(opt.id)}
                    className={`rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#F36B21] text-white'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleTogglePause}
                aria-label={paused ? 'Resume rotation' : 'Pause rotation'}
                title={paused ? 'Resume rotation' : 'Pause rotation'}
                className="ml-1 inline-flex items-center gap-1 rounded-sm border border-white/15 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/35 hover:text-white whitespace-nowrap shrink-0"
              >
                {paused ? (
                  <>
                    <Play className="h-3 w-3 text-[#F36B21]" aria-hidden="true" />
                    <span>Rotate</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3 text-slate-300" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-1.5 border-t border-white/10 pt-1.5 text-center text-[11px] text-slate-300">
              {activeSpec}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

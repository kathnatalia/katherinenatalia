import React, { useState, useRef, useCallback, useEffect } from "react";

export interface DockApp {
  id: string;
  name: string;
  icon: string;
  bg?: string;
}

interface MacOSDockProps {
  apps: DockApp[];
  onAppClick: (appId: string) => void;
  className?: string;
}

const MacOSDock: React.FC<MacOSDockProps> = ({ apps, onAppClick, className = "" }) => {
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [currentScales, setCurrentScales] = useState<number[]>(apps.map(() => 1));
  const [currentPositions, setCurrentPositions] = useState<number[]>([]);
  const [tooltip, setTooltip] = useState<{ name: string; x: number } | null>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const lastMouseMoveTime = useRef<number>(0);

  const getResponsiveConfig = useCallback(() => {
    if (typeof window === "undefined") return { baseIconSize: 52, maxScale: 1.6, effectWidth: 220 };
    const smaller = Math.min(window.innerWidth, window.innerHeight);
    if (smaller < 480) return { baseIconSize: Math.max(38, smaller * 0.08), maxScale: 1.4, effectWidth: smaller * 0.4 };
    if (smaller < 768) return { baseIconSize: Math.max(44, smaller * 0.07), maxScale: 1.5, effectWidth: smaller * 0.35 };
    return { baseIconSize: 52, maxScale: 1.75, effectWidth: 260 };
  }, []);

  const [config, setConfig] = useState(getResponsiveConfig);
  const { baseIconSize, maxScale, effectWidth } = config;
  const minScale = 1.0;
  const baseSpacing = Math.max(4, baseIconSize * 0.1);

  useEffect(() => {
    const handleResize = () => setConfig(getResponsiveConfig());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [getResponsiveConfig]);

  const calculateTargetMagnification = useCallback(
    (mx: number | null) => {
      if (mx === null) return apps.map(() => minScale);
      return apps.map((_, i) => {
        const center = i * (baseIconSize + baseSpacing) + baseIconSize / 2;
        const minX = mx - effectWidth / 2;
        const maxX = mx + effectWidth / 2;
        if (center < minX || center > maxX) return minScale;
        const theta = ((center - minX) / effectWidth) * 2 * Math.PI;
        const scale = (1 - Math.cos(Math.min(Math.max(theta, 0), 2 * Math.PI))) / 2;
        return minScale + scale * (maxScale - minScale);
      });
    },
    [apps, baseIconSize, baseSpacing, effectWidth, maxScale, minScale]
  );

  const calculatePositions = useCallback(
    (scales: number[]) => {
      let x = 0;
      return scales.map((s) => {
        const w = baseIconSize * s;
        const cx = x + w / 2;
        x += w + baseSpacing;
        return cx;
      });
    },
    [baseIconSize, baseSpacing]
  );

  useEffect(() => {
    const init = apps.map(() => minScale);
    setCurrentScales(init);
    setCurrentPositions(calculatePositions(init));
  }, [apps, calculatePositions, minScale, config]);

  const animateToTarget = useCallback(() => {
    const target = calculateTargetMagnification(mouseX);
    const targetPos = calculatePositions(target);
    const lerpFactor = mouseX !== null ? 0.2 : 0.12;

    setCurrentScales((prev) => prev.map((s, i) => s + (target[i] - s) * lerpFactor));
    setCurrentPositions((prev) => prev.map((p, i) => p + (targetPos[i] - p) * lerpFactor));

    const needsUpdate =
      currentScales.some((s, i) => Math.abs(s - target[i]) > 0.002) ||
      currentPositions.some((p, i) => Math.abs(p - targetPos[i]) > 0.1) ||
      mouseX !== null;

    if (needsUpdate) animationFrameRef.current = requestAnimationFrame(animateToTarget);
  }, [mouseX, calculateTargetMagnification, calculatePositions, currentScales, currentPositions]);

  useEffect(() => {
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    animationFrameRef.current = requestAnimationFrame(animateToTarget);
    return () => { if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current); };
  }, [animateToTarget]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const now = performance.now();
      if (now - lastMouseMoveTime.current < 16) return;
      lastMouseMoveTime.current = now;
      if (dockRef.current) {
        const rect = dockRef.current.getBoundingClientRect();
        const padding = Math.max(8, baseIconSize * 0.12);
        setMouseX(e.clientX - rect.left - padding);
      }
    },
    [baseIconSize]
  );

  const handleMouseLeave = useCallback(() => {
    setMouseX(null);
    setTooltip(null);
  }, []);

  const handleIconMouseEnter = useCallback((app: DockApp, index: number) => {
    if (iconRefs.current[index] && dockRef.current) {
      const iconRect = iconRefs.current[index]!.getBoundingClientRect();
      const dockRect = dockRef.current.getBoundingClientRect();
      setTooltip({ name: app.name, x: iconRect.left + iconRect.width / 2 - dockRect.left });
    }
  }, []);

  const handleAppClick = (appId: string, index: number) => {
    const el = iconRefs.current[index];
    if (el) {
      el.style.transition = "transform 0.18s ease-out";
      el.style.transform = `translateY(-${Math.max(6, baseIconSize * 0.14)}px)`;
      setTimeout(() => { el.style.transform = "translateY(0px)"; }, 180);
    }
    onAppClick(appId);
  };

  const contentWidth =
    currentPositions.length > 0
      ? Math.max(...currentPositions.map((p, i) => p + (baseIconSize * currentScales[i]) / 2))
      : apps.length * (baseIconSize + baseSpacing) - baseSpacing;

  const padding = Math.max(8, baseIconSize * 0.15);

  return (
    <div className={`relative ${className}`}>
      {/* Tooltip */}
      {tooltip && (
        <div
          className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-black/70 px-2.5 py-1 text-[11px] text-white backdrop-blur-sm"
          style={{ left: tooltip.x, transform: "translateX(-50%)" }}
        >
          {tooltip.name}
        </div>
      )}

      <div
        ref={dockRef}
        className="backdrop-blur-md"
        style={{
          width: `${contentWidth + padding * 2}px`,
          background: "rgba(255,255,255,0.18)",
          borderRadius: `${Math.max(14, baseIconSize * 0.4)}px`,
          border: "1px solid rgba(255,255,255,0.4)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.3)",
          padding: `${padding * 0.6}px ${padding}px`,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="relative" style={{ height: `${baseIconSize}px`, width: "100%" }}>
          {apps.map((app, i) => {
            const scale = currentScales[i] ?? 1;
            const pos = currentPositions[i] ?? 0;
            const size = baseIconSize * scale;

            return (
              <div
                key={app.id}
                ref={(el) => { iconRefs.current[i] = el; }}
                className="absolute cursor-pointer"
                onClick={() => handleAppClick(app.id, i)}
                onMouseEnter={() => handleIconMouseEnter(app, i)}
                style={{
                  left: `${pos - size / 2}px`,
                  bottom: "0px",
                  width: `${size}px`,
                  height: `${size}px`,
                  zIndex: Math.round(scale * 10),
                }}
              >
                {app.bg ? (
                  <div
                    className="h-full w-full overflow-hidden"
                    style={{
                      borderRadius: `${size * 0.22}px`,
                      background: app.bg,
                    }}
                  >
                    <img
                      src={app.icon}
                      alt={app.name}
                      className="h-full w-full object-cover"
                      draggable={false}
                    />
                  </div>
                ) : (
                  <img
                    src={app.icon}
                    alt={app.name}
                    className="h-full w-full object-contain"
                    draggable={false}
                    style={{
                      filter: `drop-shadow(0 ${scale > 1.2 ? 3 : 1}px ${scale > 1.2 ? 8 : 3}px rgba(0,0,0,${0.18 + (scale - 1) * 0.12}))`,
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MacOSDock;

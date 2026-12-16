import { useState, useRef, useEffect, useLayoutEffect, useMemo, memo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../utils/cn";
import { getToneStyle } from "../../utils/radialTones";

const MAX_SINGLE_RING_ITEMS = 9;
const MAX_RADIAL_RADIUS = 114;

/**
 * Data-driven circular geometry calculator.
 * Automatically scales radius and angular spacing from item count so future
 * items expand cleanly without hardcoded individual coordinates.
 */
function computeRadialPositions(count, { startAngleDeg = -90 } = {}) {
  if (count <= 0) return [];
  if (count === 1) return [{ dx: 0, dy: -72, radius: 72 }];

  // Single ring for up to MAX_SINGLE_RING_ITEMS; dual concentric rings if > 9
  if (count <= MAX_SINGLE_RING_ITEMS) {
    let radius = 104;
    if (count === 5) radius = 108;
    else if (count >= 6 && count <= 8) radius = 114;
    else if (count === 9) radius = MAX_RADIAL_RADIUS + 8;

    return Array.from({ length: count }, (_, idx) => {
      const angleDeg = startAngleDeg + (360 / count) * idx;
      const rad = (angleDeg * Math.PI) / 180;
      return {
        dx: Math.round(Math.cos(rad) * radius),
        dy: Math.round(Math.sin(rad) * radius),
        radius,
      };
    });
  }

  // Multi-ring fallback if many future items are added
  const innerCount = Math.ceil(count * 0.45);
  const outerCount = count - innerCount;
  const innerRadius = 74;
  const outerRadius = MAX_RADIAL_RADIUS;
  const positions = [];

  for (let i = 0; i < innerCount; i += 1) {
    const rad = ((startAngleDeg + (360 / innerCount) * i) * Math.PI) / 180;
    positions.push({
      dx: Math.round(Math.cos(rad) * innerRadius),
      dy: Math.round(Math.sin(rad) * innerRadius),
      radius: innerRadius,
    });
  }
  for (let j = 0; j < outerCount; j += 1) {
    const rad = ((startAngleDeg + 180 / outerCount + (360 / outerCount) * j) * Math.PI) / 180;
    positions.push({
      dx: Math.round(Math.cos(rad) * outerRadius),
      dy: Math.round(Math.sin(rad) * outerRadius),
      radius: outerRadius,
    });
  }
  return positions;
}

/**
 * Reusable Circular Pop-Out Menu for Hero Handwritten Labels
 *
 * - Default state: only the handwritten trigger label is shown.
 * - Hover / Keyboard focus / Click-lock: radiates colored circular items
 *   in a true data-driven ring connected back to the parent trigger.
 * - Viewport-aware clamping keeps expanded circles clear of screen edges.
 * - Escape closes the menu and restores focus to the trigger.
 */
function RadialMenu({
  id,
  label,
  ariaLabel,
  items,
  isSecondary = false,
  isCompact = false,
  startAngleDeg = -90,
  className,
  onAttentionChange,
  onPrimaryNavigate,
  onMobileOpen,
  triggerRefCallback,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [hoveredItemId, setHoveredItemId] = useState(null);
  const [activeItemId, setActiveItemId] = useState(null);
  const [shiftOffset, setShiftOffset] = useState({ x: 0, y: 0 });

  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const closeTimerRef = useRef(null);
  const suppressFocusOpenRef = useRef(false);

  const isOpen = isHovered || isLocked;

  const radialPositions = useMemo(() => {
    const raw = computeRadialPositions(items.length, { startAngleDeg });
    if (!isCompact) return raw;
    return raw.map((pos) => ({
      dx: Math.round(pos.dx * 0.8),
      dy: Math.round(pos.dy * 0.8),
      radius: Math.round(pos.radius * 0.8),
    }));
  }, [isCompact, items.length, startAngleDeg]);

  const ringRadius = radialPositions[0]?.radius || 78;

  // Keep expanded circular ring safely inside viewport margins & below floating navbar
  useLayoutEffect(() => {
    if (!isOpen || !containerRef.current || typeof window === "undefined") {
      setShiftOffset({ x: 0, y: 0 });
      return;
    }

    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const extent = ringRadius + 44;

    const minX = 24 + extent;
    const maxX = window.innerWidth - 24 - extent;
    const minY = 64 + extent;
    const maxY = window.innerHeight - 28 - extent;

    let sx = 0;
    let sy = 0;
    if (cx < minX) sx = minX - cx;
    else if (cx > maxX) sx = maxX - cx;

    if (cy < minY) sy = minY - cy;
    else if (cy > maxY) sy = maxY - cy;

    setShiftOffset({ x: Math.round(sx), y: Math.round(sy) });
  }, [isOpen, ringRadius]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  // Close open menu on Escape (whether locked or hovered) or click outside when locked
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsLocked(false);
        setIsHovered(false);
        onAttentionChange?.(null);
        suppressFocusOpenRef.current = true;
        buttonRef.current?.focus();
      }
    };

    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsLocked(false);
        setIsHovered(false);
        onAttentionChange?.(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    if (isLocked) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (isLocked) {
        document.removeEventListener("mousedown", handleClickOutside);
      }
    };
  }, [isOpen, isLocked, onAttentionChange]);

  const handleMouseEnter = () => {
    clearCloseTimer();
    setIsHovered(true);
    onAttentionChange?.(id);
  };

  const handleFocus = () => {
    if (suppressFocusOpenRef.current) {
      suppressFocusOpenRef.current = false;
      return;
    }
    handleMouseEnter();
  };

  const handleMouseLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsHovered(false);
      if (!isLocked) onAttentionChange?.(null);
    }, 220);
  };

  const handleTriggerClick = () => {
    if (onPrimaryNavigate) {
      setIsLocked(false);
      setIsHovered(false);
      onAttentionChange?.(id);
      onPrimaryNavigate(id);
      return;
    }
    if (typeof window !== "undefined" && window.innerWidth < 720 && onMobileOpen) {
      onMobileOpen(id);
      return;
    }
    const next = !isLocked;
    setIsLocked(next);
    if (!next) setIsHovered(false);
    onAttentionChange?.(next ? id : null);
  };

  const handleItemAction = (item) => {
    setActiveItemId(item.id);
    setIsLocked(false);
    setIsHovered(false);
    onAttentionChange?.(null);
    if (item.onClick) {
      item.onClick();
    }
  };

  const guideExtent = ringRadius + 16;

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "pointer-events-auto relative inline-flex items-center justify-center",
        isOpen ? "z-40" : "z-20",
        className
      )}
    >
      {/* Handwritten Trigger Button */}
      <button
        ref={(el) => {
          buttonRef.current = el;
          triggerRefCallback?.(el);
        }}
        type="button"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls={`radial-group-${id}`}
        onClick={handleTriggerClick}
        onFocus={handleFocus}
        className={cn(
          "relative z-20 inline-flex min-h-[42px] min-w-[48px] items-center justify-center rounded-full px-3 py-1.5 font-hand tracking-wide transition-transform duration-200 cursor-pointer",
          isOpen ? "scale-105 text-accent" : "hover:scale-105",
          isCompact
            ? isSecondary
              ? "text-lg"
              : "text-xl"
            : isSecondary
              ? "text-xl xl:text-2xl"
              : "text-2xl xl:text-[1.95rem]"
        )}
        style={{
          color: isOpen ? "var(--text-accent)" : "var(--callout-ink)",
          textShadow: "var(--callout-shadow)",
        }}
      >
        {label}
      </button>

      {/* Circular Radial Constellation */}
      <AnimatePresence>
        {isOpen && (
          <div
            id={`radial-group-${id}`}
            role="menu"
            aria-label={`${label} quick actions`}
            className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
            style={{
              transform: `translate(calc(-50% + ${shiftOffset.x}px), calc(-50% + ${shiftOffset.y}px))`,
            }}
          >
            {/* Subtle Connecting Hairline Orbit Ring & Spokes */}
            <motion.svg
              aria-hidden="true"
              width={guideExtent * 2}
              height={guideExtent * 2}
              viewBox={`${-guideExtent} ${-guideExtent} ${guideExtent * 2} ${guideExtent * 2}`}
              initial={{ opacity: 0, scale: 0.72 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.72 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible"
            >
              <circle
                cx="0"
                cy="0"
                r={ringRadius}
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              {radialPositions.map((pos, idx) => (
                <line
                  key={`spoke-${items[idx]?.id || idx}`}
                  x1="0"
                  y1="0"
                  x2={pos.dx}
                  y2={pos.dy}
                  stroke="var(--border-subtle)"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                />
              ))}
            </motion.svg>

            {items.map((item, idx) => {
              const Icon = item.icon;
              const pos = radialPositions[idx] || { dx: 0, dy: 0 };
              const tone = getToneStyle(item.tone);
              const isItemHovered = hoveredItemId === item.id;
              const isActive = activeItemId === item.id;

              const circleClasses = cn(
                "pointer-events-auto relative flex h-11 w-11 items-center justify-center rounded-full border shadow-lg transition-all duration-150 cursor-pointer",
                item.disabled
                  ? "opacity-55 cursor-not-allowed"
                  : "hover:scale-112 active:scale-95"
              );

              const circleStyle = {
                background: tone.surface,
                borderColor: tone.border,
                color: tone.ink,
                boxShadow:
                  isItemHovered || isActive
                    ? `0 0 0 3px ${tone.glow}, 0 10px 24px ${tone.glow}`
                    : `0 6px 16px ${tone.glow}`,
              };

              const nodeVisual = (
                <>
                  {/* Crisp High-Contrast Icon / Monogram Inside Vibrant Circle */}
                  <span className="flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-150">
                    {Icon ? (
                      <Icon className="h-[19px] w-[19px] drop-shadow-sm" aria-hidden="true" />
                    ) : (
                      <span className="font-mono text-[11px] font-bold uppercase">
                        {item.shortLabel}
                      </span>
                    )}
                  </span>

                  {/* Crisp Micro-Label Pill underneath Circle */}
                  <span
                    className={cn(
                      "pointer-events-none absolute top-full mt-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 font-sans text-[10px] font-semibold leading-tight tracking-tight shadow-md backdrop-blur-md transition-all duration-150",
                      isItemHovered ? "scale-105" : ""
                    )}
                    style={{
                      backgroundColor: "var(--surface-panel)",
                      borderColor: isItemHovered ? tone.accent : "var(--border-subtle)",
                      color: isItemHovered ? tone.accent : "var(--text-primary)",
                    }}
                  >
                    {item.shortName || item.tooltip}
                  </span>
                </>
              );

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.45 }}
                  animate={{
                    opacity: 1,
                    x: pos.dx,
                    y: pos.dy,
                    scale: 1,
                  }}
                  exit={{ opacity: 0, x: 0, y: 0, scale: 0.45 }}
                  transition={{
                    duration: 0.24,
                    delay: idx * 0.03,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "absolute -left-[22px] -top-[22px]",
                    isItemHovered ? "z-40" : "z-30"
                  )}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      role="menuitem"
                      aria-label={item.ariaLabel || item.tooltip}
                      onMouseEnter={() => setHoveredItemId(item.id)}
                      onMouseLeave={() => setHoveredItemId(null)}
                      onFocus={() => setHoveredItemId(item.id)}
                      onBlur={() => setHoveredItemId(null)}
                      onClick={() => handleItemAction(item)}
                      className={circleClasses}
                      style={circleStyle}
                    >
                      {nodeVisual}
                    </a>
                  ) : (
                    <button
                      type="button"
                      role="menuitem"
                      disabled={item.disabled}
                      aria-label={item.ariaLabel || item.tooltip}
                      onMouseEnter={() => setHoveredItemId(item.id)}
                      onMouseLeave={() => setHoveredItemId(null)}
                      onFocus={() => setHoveredItemId(item.id)}
                      onBlur={() => setHoveredItemId(null)}
                      onClick={() => !item.disabled && handleItemAction(item)}
                      className={circleClasses}
                      style={circleStyle}
                    >
                      {nodeVisual}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default memo(RadialMenu);

import { useEffect, useRef, memo } from "react";
import avatarImg from "../../assets/optimized/avatar-ritweek-clean.webp";
import { useMediaQuery, usePrefersReducedMotion } from "../../hooks/useMediaQuery";
import { cn } from "../../utils/cn";
import { DEFAULT_TARGET_VECTORS } from "../../utils/avatarVectors";

/**
 * Personal 2D Illustrated Avatar (Transparent Foreground Cutout)
 *
 * - Preserves 100% of the natural original 2D illustration (zero artificial facial overlays).
 * - Full upper-body waist-anchored directional leaning (translation + 3D turn + natural Z lean)
 *   driven by damped spring physics in a persistent RAF loop (zero React re-renders on pointer move).
 * - Category selection takes priority over ambient pointer movement; leaving Hero springs
 *   smoothly back to neutral. Touch devices use category-based poses cleanly.
 */
function AvatarStagePlaceholder({
  attentionTarget = null,
  selectedExpressionId = "neutral",
  targetVectors = DEFAULT_TARGET_VECTORS,
  heroRef = null,
  stageMode = "desktop",
  className = "",
}) {
  const wrapperRef = useRef(null);
  const portraitRef = useRef(null);

  const attentionTargetRef = useRef(attentionTarget);
  const targetVectorsRef = useRef(targetVectors);
  const targetRef = useRef({ x: 0, y: 0 });
  const bodyPosRef = useRef({ x: 0, y: 0 });
  const bodyVelRef = useRef({ x: 0, y: 0 });
  const pointerActiveRef = useRef(false);

  const prefersReducedMotion = usePrefersReducedMotion();
  const isFinePointer = useMediaQuery("(pointer: fine)");
  const isLargeViewport = useMediaQuery("(min-width: 720px)");

  useEffect(() => {
    targetVectorsRef.current = targetVectors || DEFAULT_TARGET_VECTORS;
  }, [targetVectors]);

  // Update target directional lean vector synchronously without restarting the RAF loop
  useEffect(() => {
    attentionTargetRef.current = attentionTarget;
    const vectors = targetVectorsRef.current;
    if (attentionTarget && vectors[attentionTarget]) {
      targetRef.current = { ...vectors[attentionTarget] };
    } else if (!pointerActiveRef.current) {
      targetRef.current = { x: 0, y: 0 };
    }
  }, [attentionTarget, targetVectors]);

  // Persistent spring-physics RAF loop + pointer interaction inside Hero
  useEffect(() => {
    const resetVisuals = () => {
      if (portraitRef.current) {
        portraitRef.current.style.transform = "none";
      }
      if (wrapperRef.current) {
        wrapperRef.current.dataset.gazeX = "0";
        wrapperRef.current.dataset.gazeY = "0";
        wrapperRef.current.dataset.leanDeg = "0";
      }
    };

    if (prefersReducedMotion) {
      resetVisuals();
      return undefined;
    }

    const enableMouseTracking = isFinePointer && isLargeViewport;
    let rafId = 0;
    let lastTime = performance.now();
    let isVisible = !document.hidden;

    const heroElement = heroRef?.current || document.getElementById("home");

    const handlePointerMove = (event) => {
      if (!enableMouseTracking) return;
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }

      const activeTarget = attentionTargetRef.current;
      if (activeTarget && targetVectorsRef.current[activeTarget]) return;

      const wrapper = wrapperRef.current;
      const boundsEl = heroElement || document.documentElement;
      if (!wrapper || !boundsEl) return;

      const avatarRect = wrapper.getBoundingClientRect();
      const stageRect = boundsEl.getBoundingClientRect();
      const originX = avatarRect.left + avatarRect.width * 0.5;
      const originY = avatarRect.top + avatarRect.height * 0.34;

      const halfWidth = Math.max(stageRect.width * 0.44, 220);
      const halfHeight = Math.max(stageRect.height * 0.42, 200);

      const nx = (event.clientX - originX) / halfWidth;
      const ny = (event.clientY - originY) / halfHeight;

      pointerActiveRef.current = true;
      targetRef.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      };
    };

    const handlePointerLeave = () => {
      pointerActiveRef.current = false;
      const activeTarget = attentionTargetRef.current;
      if (!activeTarget || !targetVectorsRef.current[activeTarget]) {
        targetRef.current = { x: 0, y: 0 };
      }
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      lastTime = performance.now();
    };

    if (enableMouseTracking) {
      const targetEl = heroElement || window;
      targetEl.addEventListener("pointermove", handlePointerMove, { passive: true });
      targetEl.addEventListener("pointerleave", handlePointerLeave);
      document.addEventListener("mouseleave", handlePointerLeave);
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const stepSpring = (pos, vel, tgt, stiffness, damping, dt) => {
      const fx = (tgt.x - pos.x) * stiffness - vel.x * damping;
      const fy = (tgt.y - pos.y) * stiffness - vel.y * damping;
      vel.x += fx * dt;
      vel.y += fy * dt;
      pos.x += vel.x * dt;
      pos.y += vel.y * dt;
    };

    const tick = (now) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(0.036, Math.max(0.004, rawDt || 0.016));

      if (isVisible) {
        const tgt = targetRef.current;
        const bPos = bodyPosRef.current;
        const bVel = bodyVelRef.current;

        stepSpring(bPos, bVel, tgt, 82, 13.5, dt);

        const isDesktopStage = stageMode === "desktop";
        const isTabletStage = stageMode === "tablet";

        const maxShiftX = isDesktopStage ? 16 : isTabletStage ? 12 : 8;
        const maxShiftY = isDesktopStage ? 7 : isTabletStage ? 5 : 3.5;
        const maxLeanZ = isDesktopStage ? 5.2 : isTabletStage ? 4.2 : 3.2;
        const maxRotateY = isDesktopStage ? 9.5 : isTabletStage ? 7.2 : 5.5;
        const maxRotateX = isDesktopStage ? 5.5 : isTabletStage ? 4.0 : 3.2;

        const tx = bPos.x * maxShiftX;
        const ty = bPos.y * maxShiftY;
        const rotZ = bPos.x * maxLeanZ;
        const rotY = bPos.x * maxRotateY;
        const rotX = -bPos.y * maxRotateX;

        if (portraitRef.current) {
          portraitRef.current.style.transform = `perspective(960px) translate3d(${tx.toFixed(
            2
          )}px, ${ty.toFixed(2)}px, 0) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(
            2
          )}deg) rotateZ(${rotZ.toFixed(2)}deg)`;
        }

        if (wrapperRef.current) {
          wrapperRef.current.dataset.gazeX = bPos.x.toFixed(2);
          wrapperRef.current.dataset.gazeY = bPos.y.toFixed(2);
          wrapperRef.current.dataset.leanDeg = rotZ.toFixed(2);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (enableMouseTracking) {
        const targetEl = heroElement || window;
        targetEl.removeEventListener("pointermove", handlePointerMove);
        targetEl.removeEventListener("pointerleave", handlePointerLeave);
        document.removeEventListener("mouseleave", handlePointerLeave);
      }
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [heroRef, isFinePointer, isLargeViewport, prefersReducedMotion, stageMode]);

  return (
    <div
      ref={wrapperRef}
      data-expression={selectedExpressionId}
      data-attention-target={attentionTarget || "neutral"}
      data-gaze-x="0"
      data-gaze-y="0"
      data-lean-deg="0"
      className={cn(
        "pointer-events-none relative mx-auto flex items-end justify-center select-none",
        !className && "h-[300px] w-[300px] sm:h-[360px] sm:w-[360px]",
        className
      )}
    >
      <div
        ref={portraitRef}
        className="relative aspect-square h-full max-w-full will-change-transform"
        style={{ transformOrigin: "50% 95%" }}
      >
        <img
          src={avatarImg}
          alt="Illustrated portrait of Ritweek Dubey wearing a dark grey turtleneck"
          width={680}
          height={680}
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-contain object-bottom"
        />
      </div>
    </div>
  );
}

export default memo(AvatarStagePlaceholder);

import { useCallback, useEffect, useRef, useState } from "react";
import PortfolioImage from "./PortfolioImage";
import type { ProjectImage } from "@/data/projects";

const clamp = (value: number) => Math.min(100, Math.max(0, value));

/**
 * A draggable before/after comparison. The divider can be dragged with a pointer
 * or moved with the keyboard, and both states carry their own label.
 */
export default function BeforeAfterCompare({
  before,
  after,
  label = "Drag the handle to compare the old site with the rebuild",
}: {
  before: ProjectImage;
  after: ProjectImage;
  label?: string;
}) {
  const [position, setPosition] = useState(50);
  const frame = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);

  const move = useCallback((clientX: number) => {
    const node = frame.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (!rect.width) return;
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  }, []);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (dragging.current) move(event.clientX);
    };
    const stop = () => {
      dragging.current = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
  }, [move]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((value) => clamp(value - 4));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((value) => clamp(value + 4));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(100);
    }
  };

  const ratio =
    after.width && after.height ? `${after.width} / ${after.height}` : "16 / 9";

  return (
    <div
      className="before-after"
      ref={frame}
      style={{ aspectRatio: ratio }}
      onPointerDown={(event) => {
        dragging.current = true;
        move(event.clientX);
      }}
    >
      <div className="before-after__pane">
        <PortfolioImage
          src={after.src}
          alt={after.alt}
          width={after.width}
          height={after.height}
          loading="eager"
          style={{ objectFit: "cover" }}
        />
        <span className="before-after__tag before-after__tag--after">After</span>
      </div>
      <div
        className="before-after__pane before-after__pane--before"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <PortfolioImage
          src={before.src}
          alt={before.alt}
          width={before.width}
          height={before.height}
          loading="eager"
          style={{ objectFit: "cover" }}
        />
        <span className="before-after__tag before-after__tag--before">
          Before
        </span>
      </div>
      <div className="before-after__divider" style={{ left: `${position}%` }}>
        <button
          type="button"
          className="before-after__handle"
          role="slider"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% of the old site showing`}
          onKeyDown={onKeyDown}
        >
          <span aria-hidden="true">‹ ›</span>
        </button>
      </div>
    </div>
  );
}

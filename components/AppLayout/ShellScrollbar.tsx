import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent, RefObject } from "react";
import styles from "./AppLayout.module.css";

type ScrollbarMetrics = {
  visible: boolean;
  top: number;
  height: number;
};

type DragState = {
  railTop: number;
  maxThumbTop: number;
  maxScrollTop: number;
  thumbOffset: number;
};

type ShellScrollbarProps = {
  scrollerRef: RefObject<HTMLElement | null>;
  className?: string;
};

const HIDDEN: ScrollbarMetrics = { visible: false, top: 0, height: 0 };
const clamp = (value: number, max: number) => Math.max(0, Math.min(max, value));
const same = (a: ScrollbarMetrics, b: ScrollbarMetrics) => a.visible === b.visible && a.top === b.top && a.height === b.height;

type ScrollbarStyle = CSSProperties & {
  "--scrollbar-thumb-top": string;
  "--scrollbar-thumb-height": string;
};

function getMetrics(scroller: HTMLElement | null): ScrollbarMetrics {
  if (!scroller) return HIDDEN;

  const { clientHeight, scrollHeight, scrollTop } = scroller;
  const maxScrollTop = scrollHeight - clientHeight;
  if (clientHeight <= 0 || maxScrollTop <= 1) return HIDDEN;

  const height = Math.max(Math.min(56, clientHeight), Math.round((clientHeight / scrollHeight) * clientHeight));
  const maxTop = clientHeight - height;

  return {
    visible: true,
    top: clamp(Math.round((scrollTop / maxScrollTop) * maxTop), maxTop),
    height,
  };
}

export default function ShellScrollbar({ scrollerRef, className = "" }: ShellScrollbarProps) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const [metrics, setMetrics] = useState(HIDDEN);
  const [dragging, setDragging] = useState(false);

  const getDrag = (): Omit<DragState, "thumbOffset"> | null => {
    const rail = railRef.current;
    const scroller = scrollerRef.current;
    if (!rail || !scroller || !metrics.visible) return null;

    const { top, height } = rail.getBoundingClientRect();
    const drag = {
      railTop: top,
      maxThumbTop: height - metrics.height,
      maxScrollTop: scroller.scrollHeight - scroller.clientHeight,
    };

    return drag.maxThumbTop > 0 && drag.maxScrollTop > 0 ? drag : null;
  };

  const scrollToPointer = (clientY: number, drag: Omit<DragState, "thumbOffset">, thumbOffset: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const thumbTop = clamp(clientY - drag.railTop - thumbOffset, drag.maxThumbTop);
    scroller.scrollTop = (thumbTop / drag.maxThumbTop) * drag.maxScrollTop;
  };

  const handleRailPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    event.preventDefault();

    const drag = getDrag();
    if (drag) scrollToPointer(event.clientY, drag, metrics.height / 2);
  };

  const handleThumbPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();

    const drag = getDrag();
    if (!drag) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { ...drag, thumbOffset: event.clientY - drag.railTop - metrics.top };
    setDragging(true);
  };

  const handleThumbPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag) scrollToPointer(event.clientY, drag, drag.thumbOffset);
  };

  const stopDragging = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    dragRef.current = null;
    setDragging(false);
  };

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;

    const updateMetrics = () => {
      setMetrics((current) => {
        const next = getMetrics(scrollerRef.current);
        return same(current, next) ? current : next;
      });
    };

    const resizeObserver = new ResizeObserver(updateMetrics);
    resizeObserver.observe(scroller);
    if (scroller.firstElementChild) resizeObserver.observe(scroller.firstElementChild);

    scroller.addEventListener("scroll", updateMetrics, { passive: true });
    window.addEventListener("resize", updateMetrics);
    const frameId = window.requestAnimationFrame(updateMetrics);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      scroller.removeEventListener("scroll", updateMetrics);
      window.removeEventListener("resize", updateMetrics);
    };
  }, [scrollerRef]);

  return (
    <div
      aria-hidden="true"
      className={`${styles.customScrollbar} ${className} ${metrics.visible ? styles.customScrollbarVisible : ""} ${dragging ? styles.customScrollbarDragging : ""}`}
      onPointerDown={handleRailPointerDown}
      ref={railRef}
      style={{
        "--scrollbar-thumb-top": `${metrics.top}px`,
        "--scrollbar-thumb-height": `${metrics.height}px`,
      } as ScrollbarStyle}
    >
      <div
        className={styles.customScrollbarThumb}
        onPointerCancel={stopDragging}
        onPointerDown={handleThumbPointerDown}
        onPointerMove={handleThumbPointerMove}
        onPointerUp={stopDragging}
      />
    </div>
  );
}

import { useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { board, type MapNode } from "./model";

type Size = { width: number; height: number };
type View = { x: number; y: number; scale: number };
type Drag = { startX: number; startY: number; id: number; origin: View };
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
const fitScale = (size: Size) => Math.min(size.width / board.width, size.height / board.height);

function constrain(view: View, size: Size) {
  // Leave enough of the board visible to recover orientation after a long drag.
  const { x, y, scale } = view;
  return {
    x: clamp(x, 100 - board.width * scale, size.width - 100),
    y: clamp(y, 100 - board.height * scale, size.height - 100),
    scale,
  };
}

function centered(size: Size, scale: number, node?: MapNode): View {
  // Keep neighbouring topics in view when the selected topic is at an edge.
  function offset(available: number, length: number, position?: number) {
    const extra = available - length * scale;
    return extra >= 0 || position === undefined ? extra / 2 : clamp(available / 2 - position * scale, extra, 0);
  }
  return {
    x: offset(size.width, board.width, node?.x),
    y: offset(size.height, board.height, node?.y),
    scale,
  };
}

function initial(size: Size, node: MapNode) {
  const fit = fitScale(size);
  return fit < .86 ? centered(size, .92, node) : centered(size, fit);
}

export function useBoard(selected: MapNode) {
  const viewport = useRef<HTMLDivElement>(null);
  const size = useRef<Size>(board);
  const active = useRef(selected);
  const drag = useRef<Drag | null>(null);
  const moved = useRef(false);
  const [dragging, setDragging] = useState(false);
  const [freePan, setFreePan] = useState(false);
  const [view, setView] = useState<View>({ x: 0, y: 0, scale: 1 });
  useLayoutEffect(() => { active.current = selected; }, [selected]);

  useLayoutEffect(() => {
    const element = viewport.current!;
    function measure() {
      size.current = { width: element.clientWidth, height: element.clientHeight };
      setView(initial(size.current, active.current));
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function zoom(factor: number) {
    const area = size.current;
    setView(old => {
      const scale = clamp(old.scale * factor, Math.min(.55, fitScale(area)), 2);
      const ratio = scale / old.scale;
      const x = old.x * ratio + area.width / 2 * (1 - ratio);
      const y = old.y * ratio + area.height / 2 * (1 - ratio);
      return constrain({ x, y, scale }, area);
    });
  }

  function reveal(node: MapNode) {
    const area = size.current;
    setView(old => {
      const { x, y, scale } = old;
      const left = x + node.x * scale;
      const top = y + node.y * scale;
      const w = node.width * scale / 2 + 9;
      const h = node.height * scale / 2 + 9;
      if (left >= w && left + w <= area.width && top >= h && top + h <= area.height && scale >= .8) return old;
      return centered(area, Math.max(scale, .92), node);
    });
  }

  function fit() {
    setView(centered(size.current, fitScale(size.current)));
  }

  function reset(node: MapNode) {
    setFreePan(false);
    setView(initial(size.current, node));
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    moved.current = false;
    drag.current = { startX: event.clientX, startY: event.clientY, id: event.pointerId, origin: view };
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const point = drag.current;
    if (!point || point.id !== event.pointerId) return;
    const dx = event.clientX - point.startX;
    const dy = event.clientY - point.startY;
    if (!moved.current && Math.hypot(dx, dy) < 5) return;
    if (!freePan && event.pointerType === "touch" && Math.abs(dy) > Math.abs(dx)) return;
    if (!moved.current) {
      event.currentTarget.setPointerCapture(event.pointerId);
      moved.current = true;
      setDragging(true);
    }
    const { x, y, scale } = point.origin;
    setView(constrain({ x: x + dx, y: y + dy, scale }, size.current));
  }

  function stop(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerId !== drag.current?.id) return;
    drag.current = null;
    setDragging(false);
  }

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const step = event.shiftKey ? 120 : 52;
    const arrows: Record<string, number[]> = {
      ArrowRight: [-step, 0], ArrowLeft: [step, 0], ArrowDown: [0, -step], ArrowUp: [0, step],
    };
    if (event.key === "+" || event.key === "=") zoom(1.2);
    else if (event.key === "-") zoom(1 / 1.2);
    else if (event.key === "0") fit();
    else if (arrows[event.key]) {
      const [dx, dy] = arrows[event.key];
      setView(old => constrain({ ...old, x: old.x + dx, y: old.y + dy }, size.current));
    } else return;
    event.preventDefault();
  }

  return {
    viewport, view, dragging, freePan, setFreePan, zoom, reveal, fit, reset,
    events: {
      onPointerDown: start, onPointerMove: move, onPointerUp: stop, onPointerCancel: stop,
      onKeyDown: keyDown,
      onLostPointerCapture(event: PointerEvent<HTMLDivElement>) {
        // A touch transfers implicit capture from the node to its parent while dragging.
        if (event.target === event.currentTarget) stop(event);
      },
      onPointerLeave(event: PointerEvent<HTMLDivElement>) {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) stop(event);
      },
      onClickCapture(event: React.MouseEvent) {
        if (moved.current && event.detail) event.stopPropagation();
      },
    },
  };
}

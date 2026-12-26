import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { autoUpdate, flip, offset, shift, useFloating } from "@floating-ui/react";
import "./canvasWedgeMenus.css";

export type CanvasCorner = "layers" | "controls";

export interface WedgeEntry {
  id: string;
  label: string;
  hint?: string;
  icon?: ReactNode;
  pressed?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
}

interface Props {
  corner: CanvasCorner;
  label: string;
  icon: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entries: WedgeEntry[];
  activeId?: string;
  closeOnSelect?: boolean;
}

const radius = 239;
const clamp = (value: number, max: number) => Math.max(0, Math.min(max, value));

function sector(start: number, end: number) {
  function point(angle: number) {
    const radians = angle * Math.PI / 180;
    return `${radius * Math.cos(radians)} ${radius * Math.sin(radians)}`;
  }
  return `M0 0 L${point(start)} A${radius} ${radius} 0 0 ${end > start ? 1 : 0} ${point(end)} Z`;
}

export function CanvasWedgeMenu({ corner, label, icon, open, onOpenChange, entries, activeId, closeOnSelect }: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const fan = useRef<SVGSVGElement>(null);
  const capacity = 6;
  const limit = Math.max(0, entries.length - capacity);
  const [first, setFirst] = useState(0);
  const start = clamp(first, limit);
  const activeIndex = entries.findIndex(entry => entry.id === activeId);
  const [triggerHovered, setTriggerHovered] = useState(false);
  const [tip, setTip] = useState<{ key: string; text: string } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const { refs, floatingStyles } = useFloating({
    placement: corner === "controls" ? "top-start" : "bottom-start",
    strategy: "fixed", middleware: [offset(7), flip(), shift({ padding: 8 })], whileElementsMounted: autoUpdate
  });

  function hideTip() {
    clearTimeout(timer.current);
    setTip(null);
  }
  function showTip(element: Element, key: string, text: string, immediate: boolean) {
    hideTip();
    refs.setReference(element);
    if (immediate) setTip({ key, text });
    else timer.current = setTimeout(() => setTip({ key, text }), 1000);
  }
  function endTriggerHover(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "touch") return;
    setTriggerHovered(false);
    hideTip();
  }
  useEffect(() => () => clearTimeout(timer.current), []);
  useLayoutEffect(() => {
    hideTip();
    if (!open) return;
    // Reopen on the active Layer. Keep it visible after undo, deletion or import.
    if (activeIndex >= 0) {
      setFirst(current => clamp(Math.max(activeIndex - capacity + 1, Math.min(activeIndex, current)), limit));
    } else {
      setFirst(current => clamp(current, limit));
    }
  }, [open, activeIndex, capacity, limit]);

  useEffect(() => {
    if (!open) return;
    function outside(event: Event) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) onOpenChange(false);
    }
    function escape(event: globalThis.KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented || event.isComposing) return;
      event.preventDefault();
      event.stopPropagation();
      onOpenChange(false);
      trigger.current?.focus({ preventScroll: true });
    }
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside);
    document.addEventListener("click", outside, true);
    document.addEventListener("keydown", escape, true);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("click", outside, true);
      document.removeEventListener("keydown", escape, true);
    };
  }, [open, onOpenChange]);

  useEffect(() => {
    const svg = fan.current;
    if (!open || !svg) return;
    let delta = 0;
    let lastStep = -Infinity;
    function wheel(event: WheelEvent) {
      event.preventDefault();
      event.stopPropagation();
      if (!limit || performance.now() - lastStep < 140) return;
      const movement = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (Math.sign(movement) !== Math.sign(delta)) delta = 0;
      delta += movement * (event.deltaMode === 0 ? 1 : 32);
      if (Math.abs(delta) < 24) return;
      const step = Math.sign(delta);
      lastStep = performance.now();
      delta = 0;
      hideTip();
      if (svg?.contains(document.activeElement)) trigger.current?.focus({ preventScroll: true });
      setFirst(current => clamp(current + step, limit));
    }
    svg.addEventListener("wheel", wheel, { passive: false });
    return () => svg.removeEventListener("wheel", wheel);
  }, [open, limit]);

  const bottom = corner === "controls";
  const base = bottom ? -90 : 0;
  const count = Math.min(entries.length, capacity);
  const angle = 90 / Math.max(1, count);
  const face = sector(-angle / 2, angle / 2);
  const items = entries.slice(Math.max(0, start - 1), start + capacity + 1);
  const focusIndex = useRef<number | null>(null);
  useLayoutEffect(() => {
    if (focusIndex.current === null || !open) return;
    const target = fan.current?.querySelector<SVGGElement>(`[data-index="${focusIndex.current}"][data-visible="true"]`);
    if (target) {
      target.focus();
      focusIndex.current = null;
    }
  }, [open, start]);

  function navigate(event: KeyboardEvent, index?: number) {
    if (event.key === "Escape" && !open && tip) {
      hideTip();
      event.stopPropagation();
      return;
    }
    if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    if (!open) {
      focusIndex.current = activeIndex >= 0 ? activeIndex : start;
      onOpenChange(true);
      return;
    }
    const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
    let next = index === undefined ? (start) : index + (forward ? 1 : -1);
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = entries.length - 1;
    next = Math.max(0, Math.min(entries.length - 1, next));
    const nextStart = clamp(Math.max(next - capacity + 1, Math.min(next, start)), limit);
    if (nextStart !== start) {
      focusIndex.current = next;
      setFirst(nextStart);
    } else fan.current?.querySelector<SVGGElement>(`[data-index="${next}"]`)?.focus();
  }

  function wedge(entry: WedgeEntry, index: number) {
    const slot = index - start;
    const visible = (index >= start && index < start + capacity);
    const rotation = base + (slot + .5) * angle;
    const key = `entry-${entry.id}`;
    const text = entry.hint ?? entry.label;
    const activate = () => {
      if (entry.disabled) return;
      hideTip();
      entry.onSelect?.();
      if (closeOnSelect) {
        onOpenChange(false);
        trigger.current?.focus({ preventScroll: true });
      }
    };
    return (
      <g key={key} className="wedge-item" role="button" aria-label={entry.label}
        aria-description={entry.hint}
        aria-pressed={entry.pressed} aria-disabled={entry.disabled || undefined}
        aria-hidden={!visible || !open} tabIndex={open && visible ? 0 : -1}
        data-visible={visible} data-index={index} data-entry={entry.id}
        aria-describedby={tip?.key === key ? `${id}-tip` : undefined}
        style={{ "--angle": `${rotation}deg`, "--delay": `${clamp(slot, 5) * 18}ms`,
          "--face": `var(--fan-wedge-${1 + clamp(slot, 5)})` } as CSSProperties}
        onPointerEnter={event => { if (visible && event.pointerType !== "touch") showTip(event.currentTarget, key, text, false); }}
        onPointerLeave={hideTip}
        onFocus={event => { if (event.currentTarget.matches(":focus-visible")) showTip(event.currentTarget, key, text, true); }}
        onBlur={hideTip} onClick={activate}
        onKeyDown={event => {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); if (!event.repeat) activate(); }
          else navigate(event, index);
        }}>
        <g className="wedge-material">
          <path className="wedge-face" d={face} />
          <path className="wedge-edge" d={face} fill={`url(#${id}-glass)`} />
          <foreignObject x="64" y="-12" width="166" height="24" aria-hidden="true">
            <div className="wedge-caption"><span>{entry.label}</span>{entry.icon}</div>
          </foreignObject>
        </g>
      </g>
    );
  }

  return <div className="canvas-wedge" data-corner={corner} data-open={open} ref={root}>
    <button type="button" ref={trigger} className="wedge-trigger" aria-label={label} data-hovered={triggerHovered}
      aria-expanded={open} aria-controls={`${id}-fan`} aria-describedby={tip?.key === "trigger" ? `${id}-tip` : undefined}
      onClick={() => { hideTip(); onOpenChange(!open); }} onKeyDown={event => navigate(event)}
      onPointerEnter={event => {
        if (event.pointerType === "touch") return;
        setTriggerHovered(true);
        showTip(event.currentTarget, "trigger", label, false);
      }}
      onPointerLeave={endTriggerHover} onPointerCancel={endTriggerHover} onBlur={hideTip}
      onFocus={event => { if (event.currentTarget.matches(":focus-visible")) showTip(event.currentTarget, "trigger", label, true); }}>
      {icon}
    </button>
    <svg className="wedge-fan" viewBox="0 0 240 240" ref={fan} role="group" id={`${id}-fan`}
      aria-label={label} aria-hidden={!open}
      onPointerDown={event => {
        swiped.current = false;
        if (!limit || event.button !== 0) return;
        touch.current = { x: event.clientX, y: event.clientY };
        (event.target as Element).setPointerCapture(event.pointerId);
      }}
      onPointerCancel={() => { touch.current = null; }}
      onPointerUp={event => {
        const from = touch.current;
        touch.current = null;
        if (!from) return;
        const dx = event.clientX - from.x, dy = event.clientY - from.y;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
        swiped.current = true;
        hideTip();
        const step = Math.abs(dy) >= Math.abs(dx) ? -Math.sign(dy) : Math.sign(dx);
        setFirst(current => clamp(current + step, limit));
      }}
      onClickCapture={event => { if (swiped.current) { swiped.current = false; event.stopPropagation(); event.preventDefault(); } }}>
      <defs>
        <clipPath id={`${id}-bank`}><path d={sector(base, base + 90)} /></clipPath>
        <radialGradient id={`${id}-glass`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={radius}>
          <stop offset="0" stopColor="var(--fan-glass-center)" />
          <stop offset=".62" stopColor="var(--fan-glass-middle)" />
          <stop offset=".94" stopColor="var(--fan-glass-shadow)" />
          <stop offset="1" stopColor="var(--fan-glass-rim)" />
        </radialGradient>
      </defs>
      <g transform={`translate(0 ${bottom ? 240 : 0})`}>
        {/* Keep wheel events on the fan while outgoing wedges stop accepting hits and their replacements rotate in. */}
        {open && <path d={sector(base, base + 90)} fill="transparent" pointerEvents="fill" aria-hidden="true" />}
        <g clipPath={`url(#${id}-bank)`}>{items.map((entry, i) => wedge(entry, Math.max(0, start - 1) + i))}</g>
      </g>
    </svg>
    {tip && createPortal(<div ref={refs.setFloating} role="tooltip" id={`${id}-tip`}
      className="canvas-wedge-tooltip" style={floatingStyles}>{tip.text}</div>, document.body)}
  </div>;
}

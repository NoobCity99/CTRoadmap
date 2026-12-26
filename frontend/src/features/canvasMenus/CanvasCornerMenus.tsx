import { useState } from "react";
import { useReactFlow, useStore, type FitViewOptions } from "@xyflow/react";
import { Map as FoldingMap, Spline, Workflow } from "lucide-react";
import type { View } from "../../types/atlas";
import type { ConnectorRoutingMode } from "../../lib/edgeRouting";
import { CanvasWedgeMenu, type CanvasCorner, type WedgeEntry } from "./CanvasWedgeMenu";
import { LayersIcon, ViewportIcon } from "./MenuIcons";

interface CanvasMenuProps {
  views: View[];
  activeViewId: string;
  onSelectView: (view: View) => void;
  fitViewOptions?: FitViewOptions;
  isInteractive: boolean;
  onInteractiveChange: (interactive: boolean) => void;
  connectorRoutingMode: ConnectorRoutingMode;
  onConnectorRoutingModeToggle: () => void;
}

export function CanvasCornerMenus({
  views, activeViewId, onSelectView, fitViewOptions, isInteractive, onInteractiveChange,
  connectorRoutingMode, onConnectorRoutingModeToggle
}: CanvasMenuProps) {
  const { fitView, zoomIn, zoomOut } = useReactFlow();
  const atMax = useStore(state => state.transform[2] >= state.maxZoom);
  const atMin = useStore(state => state.transform[2] <= state.minZoom);
  const avoid = connectorRoutingMode === "avoid_tiles";
  const controls: WedgeEntry[] = [
    { id: "zoom-in", label: "Zoom In", hint: "Zoom in on the map.", icon: <ViewportIcon name="Plus" />,
      disabled: atMax, onSelect: () => void zoomIn() },
    { id: "zoom-out", label: "Zoom Out", hint: "Zoom out to see more of the map.", icon: <ViewportIcon name="Minus" />,
      disabled: atMin, onSelect: () => void zoomOut() },
    { id: "fit", label: "Fit View", hint: "Fit the visible tiles in the canvas.", icon: <ViewportIcon name="FitView" />,
      onSelect: () => void fitView(fitViewOptions) },
    { id: "lock", label: isInteractive ? "Lock" : "Unlock", hint: isInteractive ? "Lock tile movement, connections and selection." : "Unlock tile movement, connections and selection.",
      icon: <ViewportIcon name={isInteractive ? "Unlock" : "Lock"} />, pressed: !isInteractive,
      onSelect: () => onInteractiveChange(!isInteractive) },
    {
      id: "routing", label: "Routing", hint: avoid ? "Connector routing: Avoid Tiles. Switch to Curved." : "Connector routing: Curved. Switch to Avoid Tiles.",
      icon: avoid ? <Spline /> : <Workflow />, pressed: avoid, onSelect: onConnectorRoutingModeToggle
    }
  ];

  const [open, setOpen] = useState<CanvasCorner | null>(null);
  const menu = (corner: CanvasCorner) => ({
    corner, open: open === corner,
    onOpenChange: (show: boolean) => setOpen(current => show ? corner : current === corner ? null : current)
  });

  return <div className="canvas-wedge-menus">
    <CanvasWedgeMenu {...menu("layers")} label="Layers menu" icon={<LayersIcon />} activeId={activeViewId} closeOnSelect
      entries={views.map(view => ({ id: view.id, label: view.title, pressed: view.id === activeViewId, onSelect: () => onSelectView(view) }))} />
    <CanvasWedgeMenu {...menu("controls")} label="Canvas controls" icon={<FoldingMap aria-hidden="true" />} entries={controls} />
  </div>;
}

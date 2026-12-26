import { autoUpdate, flip, offset, shift, size, useFloating } from "@floating-ui/react";

const middleware = [
  offset(8),
  flip({ padding: 8 }),
  shift({ padding: 8 }),
  size({
    padding: 8,
    apply({ availableHeight, elements }) {
      elements.floating.style.maxHeight = `${Math.max(0, availableHeight)}px`;
    }
  })
];

// The menu stays under its original root. Its owner handles all interaction.
export function useToolbarMenuPosition() {
  return useFloating<HTMLButtonElement>({ placement: "bottom-end", middleware, whileElementsMounted: autoUpdate });
}

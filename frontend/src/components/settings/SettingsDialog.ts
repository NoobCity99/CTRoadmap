import type { KeyboardEvent } from "react";

export function focusableElements(dialog: HTMLElement): HTMLElement[] {
  return Array.from(dialog.querySelectorAll<HTMLElement>(
    "button, a[href], input, select, textarea, summary, [tabindex]"
  )).filter((element) => element.tabIndex >= 0 && !element.matches(":disabled") &&
    !element.closest("[hidden], [inert]") && element.getClientRects().length > 0 &&
    getComputedStyle(element).visibility !== "hidden");
}

export function containDialogKey(event: KeyboardEvent, dialog: HTMLElement, onClose: () => void) {
  // Prevent workspace listeners on document/window from receiving modal input.
  event.stopPropagation();
  if (event.key === "Escape") {
    event.preventDefault();
    onClose();
    return;
  }
  if ((event.ctrlKey || event.metaKey) && ["s", "d"].includes(event.key.toLowerCase())) {
    event.preventDefault();
  }
  if (event.key !== "Tab") return;
  const items = focusableElements(dialog);
  const first = items[0], last = items[items.length - 1];
  if (!first) {
    event.preventDefault();
    dialog.focus();
  } else if (event.shiftKey && (document.activeElement === first || !items.includes(document.activeElement as HTMLElement))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !items.includes(document.activeElement as HTMLElement))) {
    event.preventDefault();
    first.focus();
  }
}

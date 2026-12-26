import { X } from "lucide-react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { containDialogKey, focusableElements } from "./SettingsDialog";
import { SettingsNav } from "./SettingsNav";
import type { SettingsSection } from "./registry";
import type { SettingsPanelProps } from "./types";

export function SettingsModal({ sections, settings, onClose }: {
  sections: readonly SettingsSection[];
  settings: SettingsPanelProps;
  onClose: () => void;
}) {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const modalRef = useRef<HTMLElement>(null);
  const scrollPositions = useRef(new Map<string, number>());
  const idPrefix = useId();

  useLayoutEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;
    modal.querySelector<HTMLElement>("[role='tab'][aria-selected='true']")?.focus();
    const containFocus = (event: FocusEvent) => {
      if (event.target instanceof Node && !modal.contains(event.target)) {
        (focusableElements(modal)[0] ?? modal).focus();
      }
    };
    document.addEventListener("focusin", containFocus);
    return () => document.removeEventListener("focusin", containFocus);
  }, []);

  useLayoutEffect(() => {
    const panel = document.getElementById(`${idPrefix}-panel-${activeSection}`);
    if (panel) panel.scrollTop = scrollPositions.current.get(activeSection) ?? 0;
  }, [activeSection, idPrefix]);

  return (
    <div className="settings-backdrop" onMouseDown={(event) => {
      event.stopPropagation();
      if (event.target === event.currentTarget) onClose();
    }} onKeyDown={(event) => {
      if (modalRef.current) containDialogKey(event, modalRef.current, onClose);
    }}>
      <section ref={modalRef} className="settings-panel settings-modal" role="dialog" aria-modal="true" aria-labelledby={`${idPrefix}-title`} tabIndex={-1}>
        <header className="settings-panel__header">
          <div><h2 id={`${idPrefix}-title`}>Settings</h2><span>UI preferences and local troubleshooting</span></div>
          <button type="button" className="mini-icon-button" onClick={onClose} aria-label="Close settings"><X size={17} /></button>
        </header>
        <div className="settings-modal__body">
          <SettingsNav sections={sections} activeSection={activeSection} idPrefix={idPrefix} onSelect={setActiveSection} />
          <div className="settings-modal__panels">
            {sections.map(({ id, component: Section }) => <div key={id} id={`${idPrefix}-panel-${id}`}
              className="settings-modal__content" role="tabpanel" aria-labelledby={`${idPrefix}-tab-${id}`}
              hidden={id !== activeSection} tabIndex={0} onScroll={(event) => {
                if (id === activeSection) scrollPositions.current.set(id, event.currentTarget.scrollTop);
              }}>
              <Section {...settings} />
            </div>)}
          </div>
        </div>
      </section>
    </div>
  );
}

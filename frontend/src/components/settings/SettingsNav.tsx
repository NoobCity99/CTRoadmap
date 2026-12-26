import { Youtube } from "lucide-react";
import { useEffect, useState, type KeyboardEvent } from "react";
import { DiscordInviteButton } from "../DiscordInvite";
import type { SettingsSection } from "./registry";

const NARROW_NAV_QUERY = "(max-width: 639px)";

export function SettingsNav({ sections, activeSection, idPrefix, onSelect }: {
  sections: readonly SettingsSection[];
  activeSection: string;
  idPrefix: string;
  onSelect: (id: string) => void;
}) {
  const [horizontal, setHorizontal] = useState(() => window.matchMedia(NARROW_NAV_QUERY).matches);
  const [coffeeImageReady, setCoffeeImageReady] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(NARROW_NAV_QUERY);
    const update = () => setHorizontal(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = sections.length - 1;
    else if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % sections.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + sections.length) % sections.length;
    else return;
    event.preventDefault();
    onSelect(sections[next].id);
    document.getElementById(`${idPrefix}-tab-${sections[next].id}`)?.focus();
  }

  return <nav className="settings-modal__nav" aria-label="Settings navigation">
    <div className="settings-nav__tabs" role="tablist" aria-label="Settings sections" aria-orientation={horizontal ? "horizontal" : "vertical"}>
      {sections.map(({ id, label }, index) => <div key={id} className="settings-nav__slot" role="presentation">
        <button
          type="button" role="tab" id={`${idPrefix}-tab-${id}`} aria-controls={`${idPrefix}-panel-${id}`}
          data-section={id} aria-selected={id === activeSection} tabIndex={id === activeSection ? 0 : -1}
          className="settings-nav__tab"
          onClick={() => onSelect(id)} onKeyDown={(event) => handleKeyDown(event, index)}
          onFocus={(event) => {
            const button = event.currentTarget;
            // Native focus scrolling can run after the focus event. Reveal the
            // entire button slot afterwards so its focus ring stays visible.
            window.requestAnimationFrame(() => {
              if (document.activeElement === button) {
                button.parentElement?.scrollIntoView({ block: "nearest", inline: "nearest" });
              }
            });
          }}
        >
          <span>{label}</span>
        </button>
      </div>)}
    </div>
    <div className="settings-nav__actions" aria-label="Help and community">
      <a className="settings-nav__coffee" href="https://www.buymeacoffee.com/noobcity99" target="_blank" rel="noopener noreferrer">
        {!coffeeImageReady && "Buy Me a Coffee"}
        <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" width={217} height={60}
          hidden={!coffeeImageReady} onLoad={() => setCoffeeImageReady(true)} />
      </a>
      <a className="youtube-tutorials-button" href="https://www.youtube.com/playlist?list=PLe-b01WqxYXE" target="_blank" rel="noopener noreferrer">
        <Youtube size={18} aria-hidden="true" />YOUTUBE TUTORIALS
      </a>
      <DiscordInviteButton label="Beta Server" />
    </div>
  </nav>;
}

import { Download, ServerCog, Trash2 } from "lucide-react";
import type { SettingsPanelProps } from "../types";

export function DebugLogSettings({ atlas, activeView, appVersion, backendHealth, debugEvents, onExportDebugLog, onClearDebugLog }: SettingsPanelProps) {
  const recentEvents = debugEvents.slice(-8).reverse();
  return (
    <>
      <div className="settings-section">
        <div className="settings-section__title">App Metadata</div>
        <div className="metadata-grid">
          <span>Version</span><strong>{appVersion?.current_version ? appVersion.current_version.replace(/^v?([0-9])/, "v$1") : "unknown"}</strong>
          <span>Channel</span><strong>{appVersion?.channel ?? "unknown"}</strong>
          <span>Deployment</span><strong>{appVersion?.deployment_type ?? "unknown"}</strong>
          <span>Build SHA</span><strong>{shortBuildSha(appVersion?.build_sha)}</strong>
          <span>Build date</span><strong>{appVersion?.build_date ?? "unknown"}</strong>
          <span>Tiles</span><strong>{atlas.tiles.length}</strong>
          <span>Links</span><strong>{atlas.links.length}</strong>
          <span>Layers</span><strong>{atlas.views.length}</strong>
          <span>Active layer</span><strong>{activeView?.title ?? "None"}</strong>
          <span>Backend</span><strong>{backendHealth}</strong>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section__title">Debug Log</div>
        <div className="settings-actions">
          <button className="toolbar-button" onClick={onExportDebugLog}><Download size={17} /> Export Debug Log</button>
          <button className="toolbar-button" onClick={onClearDebugLog}><Trash2 size={17} /> Clear Local Log</button>
        </div>
        <div className="settings-note">Log entries include event metadata and summary counts only. Atlas contents and secret-like fields are excluded.</div>
        <div className="debug-list">
          {recentEvents.length ? recentEvents.map((event) => (
            <div key={event.id} className={`debug-item debug-item--${event.severity}`}>
              <div><strong>{event.action}</strong><span>{new Date(event.timestamp).toLocaleString()}</span></div>
              <p>{event.message}</p><small><ServerCog size={13} /> {event.source}</small>
            </div>
          )) : <div className="warning-empty">No debug events yet</div>}
        </div>
      </div>
    </>
  );
}

function shortBuildSha(value: string | undefined): string {
  if (!value || value === "unknown") return "unknown";
  return value.slice(0, 12);
}

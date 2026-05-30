import { useState } from "react";

export default function ApiKeySetup({ onSave, apiKey, cxId }) {
  const [key, setKey] = useState(apiKey || "");
  const [cx, setCx] = useState(cxId || "");
  const [open, setOpen] = useState(!apiKey);

  function handleSave() {
    onSave(key.trim(), cx.trim());
    setOpen(false);
  }

  return (
    <div className="api-setup">
      <button className="btn-settings" onClick={() => setOpen(!open)}>
        {apiKey ? "⚙ API Settings" : "⚠ Set Up API Keys"}
      </button>

      {open && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="modal">
            <h2>Google Custom Search API Setup</h2>
            <p className="modal-desc">
              This app uses the official{" "}
              <strong>Google Custom Search API</strong> to find publicly
              available information. You need:
            </p>
            <ol className="setup-steps">
              <li>
                A <strong>Google API Key</strong> — get one at{" "}
                <a
                  href="https://console.cloud.google.com/apis/credentials"
                  target="_blank"
                  rel="noreferrer"
                >
                  console.cloud.google.com
                </a>{" "}
                (enable "Custom Search API")
              </li>
              <li>
                A <strong>Search Engine ID (cx)</strong> — create one at{" "}
                <a
                  href="https://programmablesearchengine.google.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  programmablesearchengine.google.com
                </a>{" "}
                — set it to search the entire web
              </li>
            </ol>
            <p className="modal-note">
              Free tier: 100 queries/day. Keys are stored only in your
              browser's localStorage.
            </p>

            <label>
              Google API Key
              <input
                type="password"
                placeholder="AIza..."
                value={key}
                onChange={(e) => setKey(e.target.value)}
              />
            </label>
            <label>
              Search Engine ID (cx)
              <input
                type="text"
                placeholder="1234567890abcdef:xyz..."
                value={cx}
                onChange={(e) => setCx(e.target.value)}
              />
            </label>

            <div className="modal-actions">
              <button className="btn-primary" onClick={handleSave} disabled={!key || !cx}>
                Save &amp; Close
              </button>
              <button className="btn-ghost" onClick={() => setOpen(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

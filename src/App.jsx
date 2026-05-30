import { useState } from "react";
import SearchForm from "./components/SearchForm";
import ResultsGrid from "./components/ResultsGrid";
import ApiKeySetup from "./components/ApiKeySetup";
import "./App.css";

const LS_KEY = "csearch_api_key";
const LS_CX = "csearch_cx";

function buildQuery({ name, college, year, platform }) {
  const parts = [];
  if (platform) parts.push(platform);
  parts.push(`"${name}"`);
  parts.push(`"${college}"`);
  if (year) {
    parts.push(`"class of ${year}"`);
  } else {
    parts.push("(student OR undergraduate OR graduate OR alumni)");
  }
  return parts.join(" ");
}

export default function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem(LS_KEY) || "");
  const [cxId, setCxId] = useState(() => localStorage.getItem(LS_CX) || "");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);
  const [lastQuery, setLastQuery] = useState("");

  function saveApiKeys(key, cx) {
    setApiKey(key);
    setCxId(cx);
    localStorage.setItem(LS_KEY, key);
    localStorage.setItem(LS_CX, cx);
  }

  async function handleSearch({ name, college, year, platform }) {
    if (!apiKey || !cxId) {
      setError("No API key set. Click 'API Settings' to add your Google Custom Search credentials.");
      setSearched(true);
      return;
    }

    setLoading(true);
    setError(null);
    setResults([]);
    setSearched(true);

    const q = buildQuery({ name, college, year, platform });
    setLastQuery(`${name} @ ${college}${year ? ` (Class of ${year})` : ""}`);

    const url = new URL("https://www.googleapis.com/customsearch/v1");
    url.searchParams.set("key", apiKey);
    url.searchParams.set("cx", cxId);
    url.searchParams.set("q", q);
    url.searchParams.set("num", "10");

    try {
      const res = await fetch(url.toString());
      const data = await res.json();

      if (!res.ok) {
        const msg = data?.error?.message || `HTTP ${res.status}`;
        if (res.status === 403 || msg.toLowerCase().includes("api key")) {
          setError(`API key error: ${msg}`);
        } else if (res.status === 429) {
          setError("429: Daily quota exceeded (100 free queries/day).");
        } else {
          setError(`Search failed: ${msg}`);
        }
        setLoading(false);
        return;
      }

      setResults(data.items || []);
    } catch (err) {
      setError(`Network error: ${err.message}`);
    }

    setLoading(false);
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-text">
            <h1>Student Finder</h1>
            <p>Search publicly available profiles &amp; directories by name and college</p>
          </div>
          <ApiKeySetup onSave={saveApiKeys} apiKey={apiKey} cxId={cxId} />
        </div>
      </header>

      <main className="app-main">
        <div className="search-card">
          <SearchForm onSearch={handleSearch} loading={loading} />
        </div>
        <ResultsGrid
          results={results}
          query={lastQuery}
          loading={loading}
          error={error}
          searched={searched}
        />
      </main>

      <footer className="app-footer">
        <p>
          Results are sourced from publicly available web pages via the Google Custom Search API.
          No private data is accessed or stored.
        </p>
      </footer>
    </div>
  );
}

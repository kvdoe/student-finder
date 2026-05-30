import ResultCard from "./ResultCard";

export default function ResultsGrid({ results, query, loading, error, searched }) {
  if (loading) {
    return (
      <div className="results-state">
        <div className="big-spinner" />
        <p>Searching public sources...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="results-state results-error">
        <span className="error-icon">⚠</span>
        <p>{error}</p>
        {error.includes("API key") && (
          <p className="error-hint">Click "API Settings" above to enter your Google Custom Search API key.</p>
        )}
        {error.includes("429") && (
          <p className="error-hint">You've hit the free tier limit (100 queries/day). Try again tomorrow or upgrade your API plan.</p>
        )}
      </div>
    );
  }

  if (!searched) {
    return (
      <div className="results-state results-empty">
        <div className="empty-icon">🔍</div>
        <p>Enter a name and college to search public profiles and directories.</p>
        <p className="empty-sub">Results pull from LinkedIn, college websites, and other public sources via Google's official search API.</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="results-state results-empty">
        <div className="empty-icon">😶</div>
        <p>No public results found for <strong>"{query}"</strong>.</p>
        <p className="empty-sub">Try a different name spelling, a broader year filter, or switch to "All Public Sources".</p>
      </div>
    );
  }

  return (
    <div className="results-section">
      <p className="results-count">
        Found <strong>{results.length}</strong> public result{results.length !== 1 ? "s" : ""} for{" "}
        <em>"{query}"</em>
      </p>
      <div className="results-grid">
        {results.map((item, i) => (
          <ResultCard key={i} item={item} />
        ))}
      </div>
    </div>
  );
}

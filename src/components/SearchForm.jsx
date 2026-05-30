import { useState, useRef, useEffect } from "react";
import { colleges, years, platforms } from "../data/colleges";

export default function SearchForm({ onSearch, loading }) {
  const [name, setName] = useState("");
  const [college, setCollege] = useState("");
  const [collegeInput, setCollegeInput] = useState("");
  const [year, setYear] = useState("");
  const [platform, setPlatform] = useState("site:linkedin.com/in");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const filtered = colleges.filter((c) =>
    c.toLowerCase().includes(collegeInput.toLowerCase())
  ).slice(0, 8);

  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function selectCollege(c) {
    setCollege(c);
    setCollegeInput(c);
    setShowDropdown(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !college) return;
    onSearch({ name: name.trim(), college, year, platform });
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name-input">Person's Name</label>
          <input
            id="name-input"
            type="text"
            placeholder='e.g. "John Smith"'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group college-group" ref={dropdownRef}>
          <label htmlFor="college-input">College / University</label>
          <input
            id="college-input"
            type="text"
            placeholder="Start typing a college..."
            value={collegeInput}
            onChange={(e) => {
              setCollegeInput(e.target.value);
              setCollege("");
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            autoComplete="off"
            required
          />
          {showDropdown && collegeInput && filtered.length > 0 && (
            <ul className="college-dropdown">
              {filtered.map((c) => (
                <li key={c} onClick={() => selectCollege(c)}>
                  {c}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="year-select">Graduation Year</label>
          <select
            id="year-select"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            {years.map((y) => (
              <option key={y.value} value={y.value}>
                {y.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="platform-select">Search Source</label>
          <select
            id="platform-select"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
          >
            {platforms.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group form-submit">
          <label>&nbsp;</label>
          <button
            type="submit"
            className="btn-primary btn-search"
            disabled={loading || !name.trim() || !college}
          >
            {loading ? (
              <span className="spinner" />
            ) : (
              "Search"
            )}
          </button>
        </div>
      </div>
    </form>
  );
}

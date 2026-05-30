export default function ResultCard({ item }) {
  const domain = (() => {
    try {
      return new URL(item.link).hostname.replace("www.", "");
    } catch {
      return "";
    }
  })();

  const favicon = `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;

  const isLinkedIn = domain.includes("linkedin.com");
  const isEdu = domain.endsWith(".edu");

  return (
    <a
      className={`result-card ${isLinkedIn ? "card-linkedin" : ""} ${isEdu ? "card-edu" : ""}`}
      href={item.link}
      target="_blank"
      rel="noreferrer noopener"
    >
      <div className="card-header">
        <img src={favicon} alt="" className="card-favicon" />
        <span className="card-domain">{domain}</span>
        {isLinkedIn && <span className="badge badge-linkedin">LinkedIn</span>}
        {isEdu && <span className="badge badge-edu">.edu</span>}
      </div>
      <h3 className="card-title">{item.title}</h3>
      <p className="card-snippet">{item.snippet}</p>
      <span className="card-link">{item.link.length > 70 ? item.link.slice(0, 70) + "…" : item.link}</span>
    </a>
  );
}

export default function Marquee() {
  const items = [
    "SDE",
    "AI / ML",
    "RESEARCH",
    "DSA",
    "REACT",
    "PYTHON",
    "HEALTHCARE AI",
    "XAI",
  ];
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((item, i) => (
          <span className="marquee-item" key={i}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

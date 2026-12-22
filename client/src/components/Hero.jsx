export default function Hero({ tag, title, subtitle, highlights = [] }) {
  return (
    <section className="hero">
      <span className="hero-tag">{tag}</span>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <div className="hero-chips">
        {highlights.map((item) => (
          <span key={item} className="hero-chip">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, lead }) {
  return (
    <div className="section-title">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      {title ? <h2>{title}</h2> : null}
      {lead ? <p className="lead">{lead}</p> : null}
    </div>
  );
}

export function Tag({ children }) {
  return <span className="tag">{children}</span>;
}

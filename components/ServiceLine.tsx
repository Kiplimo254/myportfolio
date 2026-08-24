interface ServiceLineProps {
  number: string; // "01", "02", etc.
  category: string; // e.g. "SYSTEMS"
  title: string;
  description: string;
}

export default function ServiceLine({ number, category, title, description }: ServiceLineProps) {
  return (
    <div className="service-line border-hairline-b">
      <div className="service-meta font-mono">
        <span className="service-number">{number}</span>
        <span className="service-category">{category}</span>
      </div>
      <div className="service-content">
        <h3 className="service-title font-display">{title}</h3>
        <p className="service-description font-body">{description}</p>
      </div>
    </div>
  );
}

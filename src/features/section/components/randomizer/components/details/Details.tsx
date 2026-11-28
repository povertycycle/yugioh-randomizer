import { Section } from "@/interfaces/interfaces";

interface DetailsProps {
  section: Section;
  children: React.ReactNode;
}

export const Details = ({ section, children }: DetailsProps) => {
  return (
    <div className="border-2 border-primary rounded-box p-base shrink-0 h-section flex flex-col">
      <h1>Ruleset {section.id}</h1>
      <h2>Type {section.type}</h2>
      <span>Quantity {section.quantity}</span>
      {Object.entries(section.requirements).map(([k, v]) => (
        <span key={k}>
          {k}: {typeof v === "object" ? v.map((x) => (x instanceof Date ? x.toISOString() : x)).join("-") : v}
        </span>
      ))}
      {children}
    </div>
  );
};

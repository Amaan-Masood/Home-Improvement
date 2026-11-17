import { ArrowUpRight } from "lucide-react";
import { categories, type Service } from "@/lib/site-content";

export function ServiceCard({ service, related = false }: { service: Service; related?: boolean }) {
  const category = categories.find(({ id }) => id === service.category);
  const Heading = related ? "h3" : "h2";
  return (
    <a className="service-card" href={"/services/" + service.slug}>
      <div className="card-image">
        <img src={"/media/" + service.image + ".webp"} width="832" height="412" alt={service.alt} loading="lazy" decoding="async" />
      </div>
      <div className="service-card-content">
        <p className="eyebrow">{category?.name}</p>
        <Heading>{service.name}</Heading>
        <p>{service.summary}</p>
        <span className="card-arrow"><ArrowUpRight size={19} aria-hidden /></span>
      </div>
    </a>
  );
}


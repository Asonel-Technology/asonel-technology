import { Link } from "react-router-dom";
import ServiceIcon from "./ServiceIcon";

export default function ServiceCard({ service, index, anchor = false }) {
  const number = String(index + 1).padStart(2, "0");
  const isHighlighted = index % 2 !== 0;

  return (
    <article
      id={anchor ? service.slug : undefined}
      className={`group flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
        isHighlighted ? "bg-brand-orange" : "bg-white shadow-md"
      }`}
    >
      {/* Image */}
      {service.image && (
        <div className="overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
            loading="lazy"
          />
        </div>
      )}

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Icon + number */}
        <div className="flex items-center justify-between">
          <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
            isHighlighted ? "bg-white/20 text-white" : "bg-brand-orange/10 text-brand-orange"
          }`}>
            <ServiceIcon name={service.icon} />
          </span>
          <span className={`font-serif text-3xl font-bold ${
            isHighlighted ? "text-white/20" : "text-brand-brown/10"
          }`}>
            {number}.
          </span>
        </div>

        {/* Title */}
        <h3 className={`mt-3 font-serif text-lg font-bold leading-snug ${
          isHighlighted ? "text-white" : "text-brand-brown"
        }`}>
          {service.title}
        </h3>

        {/* Description */}
        <p className={`mt-2 flex-1 text-sm leading-relaxed ${
          isHighlighted ? "text-white/75" : "text-brand-brown/60"
        }`}>
          {service.description}
        </p>

        {/* Learn more */}
        <Link
          to={`/services#${service.slug}`}
          className={`mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest transition hover:gap-3 ${
            isHighlighted ? "text-white/80 hover:text-white" : "text-brand-orange hover:text-brand-orange-dark"
          }`}
        >
          Learn more <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { teamIntro, teamMembers } from "../../data/team";
import Container from "../common/Container";

function initials(name) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("");
}

function portraitStyle(member) {
  return { objectPosition: member.imagePosition || "center 25%" };
}

function usePopIn() {
  const ref = useRef(null);
  const [popped, setPopped] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setPopped(true); observer.disconnect(); } },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, popped };
}

export default function TeamSection() {
  const { ref, popped } = usePopIn();

  return (
    <section aria-labelledby="team-heading" className="bg-white">
      <Container className="pb-16 pt-0 sm:pb-20 lg:pb-24">
        <div
          ref={ref}
          className={`overflow-hidden rounded-3xl bg-brand-brown px-6 py-10 text-white transition-all duration-700 ease-out sm:px-10 sm:py-12 ${
            popped ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
        >
          {/* Header */}
          <div className="mx-auto max-w-xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
              <svg className="h-3 w-3 text-brand-orange" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <path d="M6 0l1.5 4.5H12L8.25 7.5 9.75 12 6 9l-3.75 3 1.5-4.5L0 4.5h4.5z" />
              </svg>
              {teamIntro.eyebrow}
            </span>
            <h2 id="team-heading" className="mt-4 font-serif text-2xl font-bold sm:text-3xl">
              {teamIntro.title}
            </h2>
          </div>

          {/* Members */}
          <div className="mx-auto mt-10 flex max-w-lg flex-col items-center gap-6 sm:flex-row sm:justify-center">
            {teamMembers.map((member, index) => (
              <div
                key={member.id}
                className="group flex w-48 flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1"
                style={{ transitionDelay: `${index * 100 + 300}ms` }}
              >
                {/* Portrait */}
                <div className="relative h-36 w-36 overflow-hidden rounded-2xl ring-2 ring-brand-orange/40 transition-all duration-300 group-hover:ring-brand-orange sm:h-40 sm:w-40">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      style={portraitStyle(member)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-brand-orange font-serif text-3xl font-bold text-brand-brown">
                      {initials(member.name)}
                    </div>
                  )}
                  {/* Orange accent bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-orange" />
                </div>

                <p className="mt-3 font-serif text-base font-bold">{member.name}</p>
                <p className="mt-0.5 text-xs text-white/60">{member.role}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <Link
              to={teamIntro.cta.to}
              className="inline-flex rounded-full bg-brand-orange px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-brand-orange-dark"
            >
              {teamIntro.cta.label}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

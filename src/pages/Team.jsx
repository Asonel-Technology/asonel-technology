import Container from "../components/common/Container";
import Rise from "../components/common/Rise";
import { teamIntro, teamMembers } from "../data/team";
import usePageTitle from "../utils/usePageTitle";
import { Link } from "react-router-dom";

function initials(name) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("");
}

function MemberCard({ member, index }) {
  const isEven = index % 2 === 0;

  return (
    <Rise delay={index} className="group relative overflow-hidden rounded-3xl">
      {/* Portrait */}
      <div className="relative aspect-[3/4] overflow-hidden">
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            style={{ objectPosition: member.imagePosition || "center 25%" }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-brand-brown">
            <span className="font-serif text-6xl font-bold text-brand-orange">
              {initials(member.name)}
            </span>
          </div>
        )}

        {/* Gradient overlay — always visible at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/90 via-brand-brown/20 to-transparent" />

        {/* Hover shimmer */}
        <div className="absolute inset-0 bg-brand-orange/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Info pinned to bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
          {/* Role badge */}
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest ${
            isEven ? "bg-brand-orange text-white" : "bg-white text-brand-brown"
          }`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
            {member.role}
          </span>

          {/* Name */}
          <h2 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">
            {member.name}
          </h2>

          {/* Bio if present */}
          {member.bio && (
            <p className="mt-2 text-sm leading-relaxed text-white/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              {member.bio}
            </p>
          )}
        </div>
      </div>
    </Rise>
  );
}

export default function Team() {
  usePageTitle("Team");

  return (
    <>
      {/* Hero header */}
      <section className="relative overflow-hidden bg-brand-brown py-20 sm:py-28">
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-brand-orange/10 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-brand-orange/10 blur-2xl" aria-hidden="true" />

        <Container className="relative text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-orange/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-orange">
            <svg className="h-3 w-3" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <path d="M6 0l1.5 4.5H12L8.25 7.5 9.75 12 6 9l-3.75 3 1.5-4.5L0 4.5h4.5z" />
            </svg>
            {teamIntro.eyebrow}
          </span>
          <h1 className="mt-5 font-serif text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            {teamIntro.title}
          </h1>
          {teamIntro.text && (
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70">
              {teamIntro.text}
            </p>
          )}
        </Container>
      </section>

      {/* Team cards */}
      <section aria-labelledby="team-list" className="bg-brand-sand">
        <Container className="py-16 sm:py-20">
          <ul className={`grid gap-6 ${
            teamMembers.length === 2
              ? "mx-auto max-w-2xl sm:grid-cols-2"
              : "sm:grid-cols-2 lg:grid-cols-3"
          }`}>
            {teamMembers.map((member, index) => (
              <li key={member.id}>
                <MemberCard member={member} index={index} />
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="mt-16 flex flex-col items-center gap-4 text-center">
            <p className="font-serif text-2xl font-bold text-brand-brown sm:text-3xl">
              Want to work with us?
            </p>
            <Link
              to="/contact"
              className="rounded-full bg-brand-orange px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-brand-orange-dark"
            >
              Get in Touch
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

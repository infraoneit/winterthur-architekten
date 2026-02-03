"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const ArchitekturIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

const InnenarchitekturIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
  </svg>
);

const StatikIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
  </svg>
);

const BauleitungIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
  </svg>
);

const BrandschutzIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
  </svg>
);

const services = [
  {
    title: "Architektur",
    slug: "architektur",
    icon: <ArchitekturIcon />,
    shortDescription: "Aufnahmen und Bestandespläne, Entwürfe, Baueingaben sowie Bauprojekte, Ausschreibungspläne, Ausführungspläne, Detailpläne.",
    fullDescription: "Von der ersten Idee bis zur Fertigstellung begleiten wir Sie durch alle Phasen Ihres Bauprojekts. Unsere Architekturleistungen umfassen die komplette Planung und Projektierung von Neubauten, Umbauten und Sanierungen.",
    bulletPoints: [
      "Aufnahmen und Bestandespläne",
      "Entwürfe und Konzeptstudien",
      "Baueingaben und Bewilligungsverfahren",
      "Bauprojekte und Kostenvoranschläge",
      "Ausschreibungspläne und Vergabe",
      "Ausführungspläne und Detailpläne",
    ],
  },
  {
    title: "Innenarchitektur",
    slug: "innenarchitektur",
    icon: <InnenarchitekturIcon />,
    shortDescription: "Gebäudegrundrisse, Entwürfe, Farbberatungen, Raumkonzepte für die Region Schaffhausen und Umgebung.",
    fullDescription: "Wir gestalten Innenräume, die funktional und ästhetisch überzeugen. Von der Raumplanung über die Materialauswahl bis zur Farbgestaltung entwickeln wir massgeschneiderte Lösungen.",
    bulletPoints: [
      "Raumkonzepte und Grundrissoptimierung",
      "Farbberatung und Materialauswahl",
      "Möblierungskonzepte",
      "Lichtplanung",
      "Küchen- und Badplanung",
      "Visualisierungen",
    ],
  },
  {
    title: "Statik",
    slug: "statik",
    icon: <StatikIcon />,
    shortDescription: "Tragwerksplanung und statische Berechnungen für sichere und effiziente Baustrukturen.",
    fullDescription: "Unsere statischen Berechnungen gewährleisten die Sicherheit und Stabilität Ihres Bauwerks. Wir arbeiten mit modernsten Berechnungsmethoden und berücksichtigen alle relevanten Normen.",
    bulletPoints: [
      "Tragwerksplanung",
      "Statische Berechnungen",
      "Konstruktive Detailplanung",
      "Bauphysikalische Nachweise",
      "Erdbebensicherheit",
      "Sanierungskonzepte",
    ],
  },
  {
    title: "Bauleitung",
    slug: "bauleitung",
    icon: <BauleitungIcon />,
    shortDescription: "Professionelle Bauüberwachung und Koordination aller Gewerke für einen reibungslosen Bauablauf.",
    fullDescription: "Als Ihr Bauleiter koordinieren wir alle am Bau beteiligten Unternehmen und sorgen für die termingerechte und qualitativ hochwertige Ausführung Ihres Projekts.",
    bulletPoints: [
      "Baustellenkoordination",
      "Terminplanung und -überwachung",
      "Qualitätskontrolle",
      "Kostenkontrolle",
      "Abnahmen und Mängelbehebung",
      "Dokumentation",
    ],
  },
  {
    title: "Brandschutz",
    slug: "brandschutz",
    icon: <BrandschutzIcon />,
    shortDescription: "Brandschutzkonzepte und -nachweise gemäss aktuellen Vorschriften und Normen.",
    fullDescription: "Wir erstellen Brandschutzkonzepte und -nachweise für Ihr Bauprojekt. Dabei berücksichtigen wir alle relevanten Vorschriften und arbeiten eng mit den zuständigen Behörden zusammen.",
    bulletPoints: [
      "Brandschutzkonzepte",
      "Brandschutznachweise",
      "Flucht- und Rettungswegplanung",
      "Brandabschnittsbildung",
      "Behördenkoordination",
      "Brandschutzberatung",
    ],
  },
];

export default function LeistungenPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">
              Was wir bieten
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-4 mb-6">
              Unsere Leistungen
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl">
              Umfassende Architekturdienstleistungen aus einer Hand – von der
              ersten Idee bis zur schlüsselfertigen Übergabe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-20 h-20 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 mb-6">
                    {service.icon}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {service.fullDescription}
                  </p>
                  <ul className="space-y-3">
                    {service.bulletPoints.map((point, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm">
                          ✓
                        </div>
                        <span className="text-gray-700">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`relative ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="aspect-square bg-gradient-to-br from-amber-100 to-amber-200 rounded-3xl flex items-center justify-center">
                    <div className="text-amber-500/30 scale-[4]">{service.icon}</div>
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-amber-500/20 rounded-2xl -z-10" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Interesse geweckt?
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Kontaktieren Sie uns für ein unverbindliches Erstgespräch.
            </p>
            <Link
              href="/kontakt"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-semibold px-8 py-4 rounded-full transition-all duration-300"
            >
              Kontakt aufnehmen →
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

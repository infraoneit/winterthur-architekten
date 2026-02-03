"use client";

import { motion } from "framer-motion";

export default function ImpressumPage() {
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
                            Rechtliches
                        </span>
                        <h1 className="text-5xl md:text-6xl font-bold text-white mt-4 mb-6">
                            Impressum
                        </h1>
                    </motion.div>
                </div>
            </section>

            {/* Content */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="prose prose-lg max-w-none"
                    >
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Kontaktadresse</h2>
                        <p className="text-gray-700 mb-8">
                            <strong>Peer Höpli Architektur</strong><br />
                            Wieshofstrasse 103<br />
                            8408 Winterthur<br />
                            Schweiz
                        </p>

                        <p className="text-gray-700 mb-8">
                            <strong>Telefon:</strong> +41 77 452 58 31<br />
                            <strong>E-Mail:</strong> ph@winterthur-architekten.ch
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">Vertretungsberechtigte Person</h2>
                        <p className="text-gray-700 mb-8">
                            Peer Höpli, Inhaber
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">Handelsregistereintrag</h2>
                        <p className="text-gray-700 mb-8">
                            Einzelunternehmen gemäss Schweizer Recht
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">Haftungsausschluss</h2>
                        <p className="text-gray-700 mb-4">
                            Der Autor übernimmt keinerlei Gewähr hinsichtlich der inhaltlichen Richtigkeit,
                            Genauigkeit, Aktualität, Zuverlässigkeit und Vollständigkeit der Informationen.
                        </p>
                        <p className="text-gray-700 mb-4">
                            Haftungsansprüche gegen den Autor wegen Schäden materieller oder immaterieller Art,
                            welche aus dem Zugriff oder der Nutzung bzw. Nichtnutzung der veröffentlichten
                            Informationen, durch Missbrauch der Verbindung oder durch technische Störungen
                            entstanden sind, werden ausgeschlossen.
                        </p>
                        <p className="text-gray-700 mb-8">
                            Alle Angebote sind unverbindlich. Der Autor behält es sich ausdrücklich vor,
                            Teile der Seiten oder das gesamte Angebot ohne gesonderte Ankündigung zu verändern,
                            zu ergänzen, zu löschen oder die Veröffentlichung zeitweise oder endgültig einzustellen.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">Haftungsausschluss für Links</h2>
                        <p className="text-gray-700 mb-8">
                            Verweise und Links auf Webseiten Dritter liegen ausserhalb unseres Verantwortungsbereichs.
                            Es wird jegliche Verantwortung für solche Webseiten abgelehnt. Der Zugriff und die Nutzung
                            solcher Webseiten erfolgen auf eigene Gefahr des Nutzers.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">Urheberrechte</h2>
                        <p className="text-gray-700 mb-8">
                            Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder anderen Dateien
                            auf dieser Website gehören ausschliesslich Peer Höpli Architektur oder den speziell
                            genannten Rechtsinhabern. Für die Reproduktion jeglicher Elemente ist die schriftliche
                            Zustimmung des Urheberrechtsträgers im Voraus einzuholen.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">Anwendbares Recht</h2>
                        <p className="text-gray-700 mb-8">
                            Dieses Impressum sowie die gesamte Website unterliegen Schweizer Recht.
                            Gerichtsstand ist Winterthur, Schweiz.
                        </p>
                    </motion.div>
                </div>
            </section>
        </>
    );
}

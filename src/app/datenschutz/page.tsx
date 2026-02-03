"use client";

import { motion } from "framer-motion";

export default function DatenschutzPage() {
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
                            Datenschutzerklärung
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
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Allgemeine Hinweise</h2>
                        <p className="text-gray-700 mb-4">
                            Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Wir verarbeiten
                            Ihre Daten daher ausschliesslich auf Grundlage der gesetzlichen Bestimmungen
                            (Schweizer Datenschutzgesetz DSG, Datenschutz-Grundverordnung DSGVO).
                        </p>
                        <p className="text-gray-700 mb-8">
                            In dieser Datenschutzerklärung informieren wir Sie über die wichtigsten Aspekte
                            der Datenverarbeitung im Rahmen unserer Website.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">2. Verantwortliche Stelle</h2>
                        <p className="text-gray-700 mb-8">
                            <strong>Peer Höpli Architektur</strong><br />
                            Wieshofstrasse 103<br />
                            8408 Winterthur<br />
                            Schweiz<br /><br />
                            <strong>E-Mail:</strong> ph@winterthur-architekten.ch<br />
                            <strong>Telefon:</strong> +41 77 452 58 31
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">3. Erhebung und Speicherung personenbezogener Daten</h2>
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">3.1 Beim Besuch der Website</h3>
                        <p className="text-gray-700 mb-4">
                            Beim Aufrufen unserer Website werden durch den auf Ihrem Endgerät zum Einsatz
                            kommenden Browser automatisch Informationen an den Server unserer Website gesendet.
                            Diese Informationen werden temporär in einem sogenannten Logfile gespeichert:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 mb-8">
                            <li>IP-Adresse des anfragenden Rechners</li>
                            <li>Datum und Uhrzeit des Zugriffs</li>
                            <li>Name und URL der abgerufenen Datei</li>
                            <li>Website, von der aus der Zugriff erfolgt</li>
                            <li>Verwendeter Browser und ggf. das Betriebssystem</li>
                        </ul>

                        <h3 className="text-xl font-semibold text-gray-800 mb-4">3.2 Bei Nutzung des Kontaktformulars</h3>
                        <p className="text-gray-700 mb-8">
                            Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben
                            aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten
                            zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns
                            gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">4. Verwendung von Cookies</h2>
                        <p className="text-gray-700 mb-8">
                            Diese Website verwendet nur technisch notwendige Cookies, die für den Betrieb
                            der Website erforderlich sind. Es werden keine Tracking-Cookies oder
                            Marketing-Cookies verwendet.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">5. Ihre Rechte</h2>
                        <p className="text-gray-700 mb-4">
                            Sie haben gemäss Schweizer Datenschutzgesetz (DSG) folgende Rechte:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 mb-8">
                            <li><strong>Auskunftsrecht:</strong> Sie können jederzeit Auskunft über Ihre bei uns gespeicherten Daten verlangen.</li>
                            <li><strong>Berichtigungsrecht:</strong> Sie können die Berichtigung unrichtiger Daten verlangen.</li>
                            <li><strong>Löschungsrecht:</strong> Sie können die Löschung Ihrer Daten verlangen.</li>
                            <li><strong>Widerspruchsrecht:</strong> Sie können der Verarbeitung Ihrer Daten widersprechen.</li>
                            <li><strong>Datenübertragbarkeit:</strong> Sie können verlangen, dass wir Ihnen Ihre Daten in einem gängigen Format übermitteln.</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">6. Datensicherheit</h2>
                        <p className="text-gray-700 mb-8">
                            Wir verwenden innerhalb des Website-Besuchs das verbreitete SSL-Verfahren
                            (Secure Socket Layer) in Verbindung mit der jeweils höchsten Verschlüsselungsstufe,
                            die von Ihrem Browser unterstützt wird. Ob eine einzelne Seite unseres
                            Internetauftrittes verschlüsselt übertragen wird, erkennen Sie an der geschlossenen
                            Darstellung des Schlüssel- beziehungsweise Schloss-Symbols in der Statusleiste
                            Ihres Browsers.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">7. Aktualität und Änderung dieser Datenschutzerklärung</h2>
                        <p className="text-gray-700 mb-8">
                            Diese Datenschutzerklärung ist aktuell gültig und hat den Stand Januar 2025.
                            Durch die Weiterentwicklung unserer Website und Angebote oder aufgrund
                            geänderter gesetzlicher beziehungsweise behördlicher Vorgaben kann es
                            notwendig werden, diese Datenschutzerklärung zu ändern.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">8. Anwendbares Recht</h2>
                        <p className="text-gray-700 mb-8">
                            Diese Datenschutzerklärung unterliegt Schweizer Recht. Gerichtsstand ist
                            Winterthur, Schweiz.
                        </p>
                    </motion.div>
                </div>
            </section>
        </>
    );
}

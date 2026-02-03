"use client";

import { motion } from "framer-motion";

export default function AGBPage() {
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
                            Allgemeine Geschäftsbedingungen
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
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Geltungsbereich</h2>
                        <p className="text-gray-700 mb-8">
                            Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge zwischen
                            Peer Höpli Architektur, Wieshofstrasse 103, 8408 Winterthur (nachfolgend
                            «Auftragnehmer») und dem Auftraggeber über Architektur- und Planungsleistungen.
                            Abweichende Bedingungen des Auftraggebers werden nicht anerkannt, es sei denn,
                            der Auftragnehmer stimmt ihrer Geltung ausdrücklich schriftlich zu.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">2. Vertragsgrundlagen</h2>
                        <p className="text-gray-700 mb-4">
                            Die Leistungen des Auftragnehmers richten sich nach:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 mb-8">
                            <li>Dem schriftlichen Einzelvertrag mit Leistungsbeschrieb</li>
                            <li>Der SIA-Ordnung 102 (Ordnung für Leistungen und Honorare der Architekten und Architektinnen) in der jeweils gültigen Fassung</li>
                            <li>Diesen Allgemeinen Geschäftsbedingungen</li>
                            <li>Den anerkannten Regeln der Baukunde</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">3. Leistungsumfang</h2>
                        <p className="text-gray-700 mb-8">
                            Der Umfang der zu erbringenden Leistungen wird im Einzelvertrag festgelegt.
                            Änderungen und Ergänzungen des Leistungsumfangs bedürfen der Schriftform.
                            Leistungen, die über den vereinbarten Umfang hinausgehen, werden nach Aufwand
                            gemäss den vereinbarten Ansätzen vergütet.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">4. Honorar und Zahlungsbedingungen</h2>
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">4.1 Honorarberechnung</h3>
                        <p className="text-gray-700 mb-4">
                            Das Honorar wird nach einer der folgenden Methoden berechnet, wie im Einzelvertrag festgelegt:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 mb-8">
                            <li>Zeitaufwand nach vereinbarten Stundenansätzen</li>
                            <li>Pauschalhonorar für definierte Leistungen</li>
                            <li>Prozentual nach Baukosten gemäss SIA 102</li>
                        </ul>

                        <h3 className="text-xl font-semibold text-gray-800 mb-4">4.2 Zahlungsbedingungen</h3>
                        <p className="text-gray-700 mb-8">
                            Rechnungen sind innert 30 Tagen nach Rechnungsdatum ohne Abzug zahlbar.
                            Bei Zahlungsverzug ist der Auftragnehmer berechtigt, Verzugszinsen von 5% p.a.
                            zu berechnen. Der Auftragnehmer ist berechtigt, Akontozahlungen entsprechend
                            dem Projektfortschritt in Rechnung zu stellen.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">5. Mitwirkungspflichten des Auftraggebers</h2>
                        <p className="text-gray-700 mb-8">
                            Der Auftraggeber stellt dem Auftragnehmer alle für die Auftragserfüllung
                            notwendigen Unterlagen, Informationen und Entscheidungen rechtzeitig zur
                            Verfügung. Verzögerungen, die auf fehlende oder verspätete Mitwirkung des
                            Auftraggebers zurückzuführen sind, gehen zulasten des Auftraggebers.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">6. Urheberrecht</h2>
                        <p className="text-gray-700 mb-8">
                            Die Urheberrechte an den vom Auftragnehmer erarbeiteten Plänen, Entwürfen,
                            Berechnungen und sonstigen Unterlagen verbleiben beim Auftragnehmer.
                            Der Auftraggeber erhält ein einfaches, nicht übertragbares Nutzungsrecht
                            für den vereinbarten Verwendungszweck. Eine anderweitige Verwendung,
                            insbesondere die Weitergabe an Dritte, bedarf der schriftlichen Zustimmung
                            des Auftragnehmers.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">7. Haftung</h2>
                        <p className="text-gray-700 mb-4">
                            Der Auftragnehmer haftet für Schäden, die er durch schuldhafte Verletzung
                            seiner vertraglichen Pflichten verursacht hat. Die Haftung für leichte
                            Fahrlässigkeit ist ausgeschlossen, soweit keine Personenschäden betroffen sind.
                        </p>
                        <p className="text-gray-700 mb-8">
                            Die Haftung ist in jedem Fall beschränkt auf die Deckungssumme der
                            Berufshaftpflichtversicherung des Auftragnehmers.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">8. Kündigung</h2>
                        <p className="text-gray-700 mb-8">
                            Beide Parteien können den Vertrag jederzeit aus wichtigem Grund schriftlich
                            kündigen. Bei Kündigung ohne wichtigen Grund durch den Auftraggeber ist das
                            Honorar für die bereits erbrachten Leistungen sowie ein angemessener
                            Schadenersatz geschuldet. Bei Kündigung durch den Auftragnehmer ohne
                            wichtigen Grund hat dieser den daraus entstehenden Schaden zu ersetzen.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">9. Vertraulichkeit</h2>
                        <p className="text-gray-700 mb-8">
                            Beide Parteien verpflichten sich, alle im Zusammenhang mit dem Vertrag
                            erhaltenen vertraulichen Informationen vertraulich zu behandeln und nicht
                            an Dritte weiterzugeben, es sei denn, dies ist zur Vertragserfüllung
                            erforderlich.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-12">10. Schlussbestimmungen</h2>
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">10.1 Anwendbares Recht</h3>
                        <p className="text-gray-700 mb-4">
                            Diese AGB und alle Verträge zwischen dem Auftragnehmer und dem Auftraggeber
                            unterliegen Schweizer Recht.
                        </p>

                        <h3 className="text-xl font-semibold text-gray-800 mb-4">10.2 Gerichtsstand</h3>
                        <p className="text-gray-700 mb-4">
                            Ausschliesslicher Gerichtsstand für alle Streitigkeiten aus oder im
                            Zusammenhang mit diesen AGB ist Winterthur, Schweiz.
                        </p>

                        <h3 className="text-xl font-semibold text-gray-800 mb-4">10.3 Salvatorische Klausel</h3>
                        <p className="text-gray-700 mb-8">
                            Sollten einzelne Bestimmungen dieser AGB ganz oder teilweise unwirksam sein
                            oder werden, so wird hierdurch die Gültigkeit der übrigen Bestimmungen nicht
                            berührt.
                        </p>

                        <p className="text-gray-500 mt-12 text-sm">
                            Stand: Januar 2025
                        </p>
                    </motion.div>
                </div>
            </section>
        </>
    );
}

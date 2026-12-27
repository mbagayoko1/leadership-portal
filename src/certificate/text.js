// Wording printed on the certificate, in both languages (prompts/certificate-design.md).
// Kept here, in the certificate's own chunk, rather than in src/i18n.js, because
// it is only needed when a certificate is shown. check-data checks it like i18n.
export const CERT_TEXT = {
  en: {
    heading: "Certificate of completion", headingProgramme: "Programme certificate of completion",
    completed: "has completed the online course", completedProgramme: "has completed the full programme",
    programmeTitle: "Leadership & Communication programme",
    took: "{lessons} lessons, the module quiz passed ({pass} or more), {hours} hours of learning",
    tookProgramme: "{modules} modules in {phases} phases, {hours} hours of learning",
    issued: "Issued by {issuer} on {date}", id: "Certificate ID", verify: "Scan or visit to verify",
    sigPh: ["Name of the programme coordinator", "Name of the mentor"], name: "Learner's full name",
    footer: "Certificate of completion, not an academic credit or an accredited qualification. The fine lines and the ID help spot copies; the verification page is the proof.",
    sampleFooter: "Sample: not a valid certificate."
  },
  fr: {
    heading: "Certificat de réussite", headingProgramme: "Certificat de réussite du programme",
    completed: "a suivi avec succès le cours en ligne", completedProgramme: "a suivi avec succès l'ensemble du programme",
    programmeTitle: "Programme Leadership et communication",
    took: "{lessons} leçons, quiz du module réussi ({pass} ou plus), {hours} heures de formation",
    tookProgramme: "{modules} modules en {phases} phases, {hours} heures de formation",
    issued: "Délivré par {issuer} le {date}", id: "Identifiant du certificat", verify: "Scannez ou consultez l'adresse pour vérifier",
    sigPh: ["Nom (coordination du programme)", "Nom (mentor)"], name: "Nom complet de l'apprenant",
    footer: "Certificat de réussite : ni crédit universitaire, ni qualification accréditée. Les lignes fines et l'identifiant aident à repérer les copies ; la page de vérification fait foi.",
    sampleFooter: "Exemple : certificat non valable."
  }
};

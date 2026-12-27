// Unit checks for the module look (prompts/module-visual-design.md). Run: npm run test:look
const K = await import("../src/modules/look.js");
const { DIAGRAMS } = await import("../src/diagrams/specs.js");
const EN = (await import("../src/guides/en.js")).default;
const FR = (await import("../src/guides/fr.js")).default;
const { GUIDE_IDS } = await import("../src/guides/ids.js");
let pass = 0, fail = 0; const ok = (n, c, x = "") => { c ? pass++ : (fail++, console.log("FAIL", n, x)); };

// Phase colours are readable
for (const [n, p] of Object.entries(K.PHASES)) {
  ok(n + " ink on white", K.contrast(p.ink, "#FFFFFF") >= 4.5, K.contrast(p.ink, "#FFFFFF"));
  ok(n + " ink on its tile", K.contrast(p.ink, p.soft) >= 4.5, K.contrast(p.ink, p.soft));
}
ok("contrast black/white is 21", Math.round(K.contrast("#000000", "#FFFFFF")) === 21);

// Every guide module has a look, a known phase and a signature diagram
ok("every guide module has a look", GUIDE_IDS.every(id => K.LOOK[id]));
ok("phases exist", Object.values(K.LOOK).every(l => K.PHASES[l.phase]));
ok("signature diagrams exist", GUIDE_IDS.every(id => DIAGRAMS[id] && DIAGRAMS[id][K.LOOK[id].model]));
ok("unknown module falls back", K.lookOf("zz").emblem === "book");

// Step times
const pm = K.parseMinutes;
ok("minutes", pm("20 minutes") === 20 && pm("15 minutes to send") === 15 && pm("15 minutes pour l'envoi") === 15);
ok("hours in words", pm("One hour") === 60 && pm("Two hours") === 120 && pm("Une heure") === 60 && pm("Deux heures") === 120);
ok("hours and minutes", pm("1 h 30") === 90 && pm("1 h") === 60 && pm("10 min") === 10);
ok("recurring is not a task", pm("10 minutes daily") === null && pm("10 minutes par jour") === null && pm("5 minutes per meeting") === null && pm("15 minutes par semaine") === null);
ok("open-ended is not a task", pm("During meetings") === null && pm("Pendant la semaine") === null && pm("Three rehearsals") === null && pm("") === null);
ok("step sum", JSON.stringify(K.stepMinutes([{ time: "20 minutes" }, { time: "One hour" }, { time: "10 minutes daily" }])) === '{"min":80,"ongoing":1}');
ok("format", K.fmtMinutes(45) === "45\u00a0min" && K.fmtMinutes(60) === "1\u00a0h" && K.fmtMinutes(100) === "1\u00a0h 40" && K.fmtMinutes(125) === "2\u00a0h 05");
ok("same total in both languages", GUIDE_IDS.every(id => K.stepMinutes(EN[id].steps).min === K.stepMinutes(FR[id].steps).min), GUIDE_IDS.filter(id => K.stepMinutes(EN[id].steps).min !== K.stepMinutes(FR[id].steps).min).join());

// Who and where
ok("who and where", JSON.stringify(K.sceneMeta("Aminata, a monitoring and evaluation analyst in Dakar, is asked to speak.")) === JSON.stringify({ who: "Aminata, monitoring and evaluation analyst", where: "Dakar" }));
ok("whose clause", K.sceneMeta("Thi Lan, a programme analyst in Hanoi whose first language is Vietnamese, presents.").where === "Hanoi");
ok("French article kept", K.sceneMeta("Nadia, économiste au Caire, doit présenter.").where === "Le Caire");
ok("no match, no meta", K.sceneMeta("Isabel leads a four-person data team in Montevideo.") === null && K.sceneMeta("") === null);
ok("most scenes have meta", GUIDE_IDS.flatMap(id => EN[id].examples).filter(x => K.sceneMeta(x.scene)).length >= 60);

// Change markers
const mc = K.markChanges('Good morning. "Evidence that reaches the people who decide" matters.', ['"Evidence that reaches the people who decide" states a value.', "No quote here."]);
ok("marks a quoted change", mc.parts.length === 3 && mc.parts[1].n === 1 && mc.marked.has(0) && !mc.marked.has(1));
ok("text unchanged", mc.parts.map(p => (typeof p === "string" ? p : p.text)).join("") === 'Good morning. "Evidence that reaches the people who decide" matters.');
ok("no match leaves text whole", K.markChanges("Hello there.", ['"Not in it at all"']).parts.join("") === "Hello there.");
ok("guide text always rebuilt exactly", GUIDE_IDS.every(id => [EN, FR].every(G => G[id].examples.every(x => K.markChanges(x.better, x.changes).parts.map(p => (typeof p === "string" ? p : p.text)).join("") === x.better))));
ok("first sentence", K.firstSentence("One. Two.") === "One." && K.firstSentence("No stop") === "No stop");

console.log(`look: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

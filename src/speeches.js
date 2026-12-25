// Speech library: 30 original motivational speeches for participants to
// read, study and deliver (EN/FR). Each speech lists its quotes, analogies,
// rhetorical techniques, delivery notes, call to action and a reflection
// question.
//
// Quotes come only from QUOTES below: short lines whose wording and
// attribution are well documented (public-domain classics, official
// statements, and lines already verified for the Personal Development
// speakers). French renderings of English quotes are free translations.

const Q = {
  unfpa: { text: "Deliver a world where every pregnancy is wanted, every childbirth is safe and every young person's potential is fulfilled.", fr: "Un monde où chaque grossesse est désirée, chaque accouchement sans danger et le potentiel de chaque jeune pleinement réalisé.", by: "UNFPA", src: { en: "Mission statement", fr: "Énoncé de mission" } },
  sinekWhy: { text: "People don't buy what you do; they buy why you do it.", fr: "Les gens n'achètent pas ce que vous faites ; ils achètent la raison pour laquelle vous le faites.", by: "Simon Sinek", src: { en: "TED talk, 2009", fr: "Conférence TED, 2009" } },
  laoTzu: { text: "A journey of a thousand miles begins with a single step.", fr: "Un voyage de mille lieues commence par un premier pas.", by: "Lao Tzu", src: { en: "Tao Te Ching, chapter 64", fr: "Tao Te King, chapitre 64" } },
  mandelaHills: { text: "After climbing a great hill, one only finds that there are many more hills to climb.", fr: "Après avoir gravi une haute colline, on découvre qu'il reste beaucoup d'autres collines à gravir.", by: "Nelson Mandela", src: { en: "Long Walk to Freedom, 1994", fr: "Un long chemin vers la liberté, 1994" } },
  munroe: { text: "The greatest tragedy in life is not death, but a life without a purpose.", fr: "La plus grande tragédie de la vie n'est pas la mort, mais une vie sans but.", by: "Myles Munroe", src: { en: "Widely attributed", fr: "Attribution largement répandue" } },
  nkrumah: { text: "We face neither East nor West; we face forward.", fr: "Nous ne sommes tournés ni vers l'Est ni vers l'Ouest ; nous regardons devant nous.", by: "Kwame Nkrumah", src: { en: "Speech, 1960", fr: "Discours, 1960" } },
  robbins: { text: "Where focus goes, energy flows.", fr: "Là où va l'attention, va l'énergie.", by: "Tony Robbins", src: { en: "Widely attributed", fr: "Attribution largement répandue" } },
  annan: { text: "Knowledge is power. Information is liberating. Education is the premise of progress, in every society, in every family.", fr: "Le savoir est pouvoir. L'information libère. L'éducation est la condition du progrès, dans chaque société, dans chaque famille.", by: "Kofi Annan", src: { en: "Global Knowledge conference, World Bank, 1997", fr: "Conférence Global Knowledge, Banque mondiale, 1997" } },
  lion: { text: "Until the lion learns to write, tales of the hunt will glorify the hunter.", fr: "Tant que le lion n'aura pas appris à écrire, les récits de chasse glorifieront le chasseur.", by: "African proverb, popularised by Chinua Achebe", src: { en: "Proverb", fr: "Proverbe" } },
  aurelius: { text: "The impediment to action advances action. What stands in the way becomes the way.", fr: "L'obstacle à l'action fait avancer l'action. Ce qui barre le chemin devient le chemin.", by: "Marcus Aurelius", src: { en: "Meditations, 5.20", fr: "Pensées pour moi-même, V, 20" } },
  holiday: { text: "The obstacle is the way.", fr: "L'obstacle est le chemin.", by: "Ryan Holiday", src: { en: "Book title, 2014", fr: "Titre de livre, 2014" } },
  lesbrown: { text: "Someone's opinion of you does not have to become your reality.", fr: "L'opinion de quelqu'un sur vous n'a pas à devenir votre réalité.", by: "Les Brown", src: { en: "Widely attributed", fr: "Attribution largement répandue" } },
  mlkForward: { text: "Whatever you do, you have to keep moving forward.", fr: "Quoi que vous fassiez, vous devez continuer d'avancer.", by: "Martin Luther King Jr.", src: { en: "Speech to students, Philadelphia, 1967", fr: "Discours à des élèves, Philadelphie, 1967" } },
  dweck: { text: "Becoming is better than being.", fr: "Devenir vaut mieux qu'être.", by: "Carol Dweck", src: { en: "Mindset, 2006", fr: "Mindset, 2006" } },
  eleanor: { text: "You must do the thing you think you cannot do.", fr: "Vous devez faire ce que vous pensez ne pas pouvoir faire.", by: "Eleanor Roosevelt", src: { en: "You Learn by Living, 1960", fr: "You Learn by Living, 1960" } },
  tutu: { text: "Do your little bit of good where you are; it's those little bits of good put together that overwhelm the world.", fr: "Faites votre petite part de bien là où vous êtes ; ce sont ces petites parts de bien réunies qui transforment le monde.", by: "Desmond Tutu", src: { en: "Widely attributed", fr: "Attribution largement répandue" } },
  roosevelt: { text: "It is not the critic who counts.", fr: "Ce n'est pas le critique qui compte.", by: "Theodore Roosevelt", src: { en: "\"Citizenship in a Republic\", Paris, 1910", fr: "« La citoyenneté dans une république », Paris, 1910" } },
  mobama: { text: "When they go low, we go high.", fr: "Quand ils s'abaissent, nous nous élevons.", by: "Michelle Obama", src: { en: "Democratic National Convention, 2016", fr: "Convention nationale démocrate, 2016" } },
  rohnDisc: { text: "Discipline is the bridge between goals and accomplishment.", fr: "La discipline est le pont entre les objectifs et leur accomplissement.", by: "Jim Rohn", src: { en: "Widely attributed", fr: "Attribution largement répandue" } },
  duckworth: { text: "Enthusiasm is common. Endurance is rare.", fr: "L'enthousiasme est courant. L'endurance est rare.", by: "Angela Duckworth", src: { en: "Grit, 2016", fr: "Grit, 2016" } },
  rohnWork: { text: "Work harder on yourself than you do on your job.", fr: "Travaillez davantage sur vous-même que sur votre emploi.", by: "Jim Rohn", src: { en: "Widely attributed", fr: "Attribution largement répandue" } },
  sharma: { text: "Own your morning. Elevate your life.", fr: "Maîtrisez votre matin. Élevez votre vie.", by: "Robin Sharma", src: { en: "The 5AM Club, 2018", fr: "Le Club des 5 heures du matin, 2018" } },
  goldsmith: { text: "What got you here won't get you there.", fr: "Ce qui vous a amené ici ne vous mènera pas plus loin.", by: "Marshall Goldsmith", src: { en: "Book title, 2007", fr: "Titre de livre, 2007" } },
  maxwell: { text: "Leadership is influence. Nothing more, nothing less.", fr: "Le leadership, c'est l'influence. Rien de plus, rien de moins.", by: "John C. Maxwell", src: { en: "The 21 Irrefutable Laws of Leadership, 1998", fr: "Les 21 lois irréfutables du leadership, 1998" } },
  ziglar: { text: "Your attitude, not your aptitude, will determine your altitude.", fr: "C'est votre attitude, et non votre aptitude, qui déterminera votre altitude.", by: "Zig Ziglar", src: { en: "Widely attributed", fr: "Attribution largement répandue" } },
  covey: { text: "Seek first to understand, then to be understood.", fr: "Cherchez d'abord à comprendre, ensuite à être compris.", by: "Stephen R. Covey", src: { en: "The 7 Habits of Highly Effective People, 1989", fr: "Les 7 habitudes de ceux qui réalisent tout ce qu'ils entreprennent, 1989" } },
  brene: { text: "Clear is kind. Unclear is unkind.", fr: "Être clair, c'est être bienveillant. Être flou, c'est ne pas l'être.", by: "Brené Brown", src: { en: "Dare to Lead, 2018", fr: "Dare to Lead, 2018" } },
  breneVuln: { text: "Vulnerability is the birthplace of innovation, creativity and change.", fr: "La vulnérabilité est le berceau de l'innovation, de la créativité et du changement.", by: "Brené Brown", src: { en: "TED talk, 2012", fr: "Conférence TED, 2012" } },
  mlkOthers: { text: "Life's most persistent and urgent question is, 'What are you doing for others?'", fr: "La question la plus persistante et la plus urgente de la vie est : « Que faites-vous pour les autres ? »", by: "Martin Luther King Jr.", src: { en: "Speech, Montgomery, Alabama, 1957", fr: "Discours, Montgomery (Alabama), 1957" } },
  sandberg: { text: "Don't leave before you leave.", fr: "Ne partez pas avant de partir.", by: "Sheryl Sandberg", src: { en: "TED talk, 2010", fr: "Conférence TED, 2010" } },
  malala: { text: "One child, one teacher, one book, one pen can change the world.", fr: "Un enfant, un enseignant, un livre, un stylo peuvent changer le monde.", by: "Malala Yousafzai", src: { en: "UN Youth Assembly, 2013", fr: "Assemblée de la jeunesse de l'ONU, 2013" } },
  far: { text: "If you want to go fast, go alone; if you want to go far, go together.", fr: "Si tu veux aller vite, marche seul ; si tu veux aller loin, marchons ensemble.", by: "Proverb often described as African", src: { en: "Proverb", fr: "Proverbe" } },
  hammarskjold: { text: "The United Nations was not created to take mankind to heaven, but to save humanity from hell.", fr: "Les Nations Unies n'ont pas été créées pour conduire l'humanité au paradis, mais pour la sauver de l'enfer.", by: "Dag Hammarskjöld", src: { en: "Speech, 1954", fr: "Discours, 1954" } },
  maathai: { text: "I will be a hummingbird. I will do the best I can.", fr: "Je serai un colibri. Je ferai de mon mieux.", by: "Wangari Maathai", src: { en: "From the hummingbird story she often told", fr: "Tiré de l'histoire du colibri qu'elle racontait souvent" } },
  mandelaEdu: { text: "Education is the most powerful weapon which you can use to change the world.", fr: "L'éducation est l'arme la plus puissante que l'on puisse utiliser pour changer le monde.", by: "Nelson Mandela", src: { en: "Speech, Johannesburg, 2003", fr: "Discours, Johannesburg, 2003" } }
};

export const SPEECH_THEMES = {
  purpose: { en: "Purpose and vision", fr: "Raison d'être et vision" },
  resilience: { en: "Resilience", fr: "Résilience" },
  discipline: { en: "Discipline and growth", fr: "Discipline et croissance" },
  leadership: { en: "Leading and serving", fr: "Diriger et servir" },
  voice: { en: "Courage and voice", fr: "Courage et prise de parole" },
  together: { en: "Teams, partnership and legacy", fr: "Équipe, partenariat et héritage" }
};

export const DEVICES = {
  question: { en: "Rhetorical question", fr: "Question rhétorique" },
  story: { en: "Story or anecdote", fr: "Récit ou anecdote" },
  metaphor: { en: "Extended metaphor", fr: "Métaphore filée" },
  three: { en: "Rule of three", fr: "Règle de trois" },
  anaphora: { en: "Anaphora (repeated openings)", fr: "Anaphore (débuts répétés)" },
  antithesis: { en: "Contrast (antithesis)", fr: "Contraste (antithèse)" },
  repetition: { en: "Repetition of a key phrase", fr: "Répétition d'une formule clé" },
  callback: { en: "Callback to the opening", fr: "Retour à l'introduction" },
  cta: { en: "Concrete call to action", fr: "Appel à l'action concret" }
};

const q = (...keys) => keys.map(k => Q[k]);

// The quote bank is shared with the speech builder, which may only use these lines.
export const QUOTES = Q;

export const SPEECHES = [
  {
    id: "s01", theme: "purpose",
    title: { en: "Why We Do This Work", fr: "Pourquoi nous faisons ce travail" },
    occasion: { en: "Opening a team retreat or planning meeting", fr: "Ouverture d'une retraite d'équipe ou d'une réunion de planification" },
    key: { en: "Our work matters to people who will never know our names, so keep the purpose in view.", fr: "Notre travail compte pour des personnes qui ne connaîtront jamais nos noms : gardons notre raison d'être en vue." },
    text: {
      en: `Colleagues, before we open the agenda, I want to start with one question: why are we here?

Not why we are in this room. Why we do this work at all.

Somewhere in our region tonight, a young woman is going into labour. Whether she and her baby are safe will depend on a midwife, on supplies, on a referral system, and on data that told someone where the gaps were. It is a chain, and it is only as strong as its weakest link. Every link passes, at some point, through work like ours.

Think of a lighthouse. It never meets the ships it saves. It never hears their thanks. It simply keeps its light on, night after night, because somewhere in the dark a ship is counting on it. That is what we are. Most of the people we serve will never know our names. They will only know that the light was on.

UNFPA exists to deliver a world where every pregnancy is wanted, every childbirth is safe and every young person's potential is fulfilled. Three promises. Not slogans: promises.

So this week, when the slides get long and the debates get tired, come back to that question. Why are we here? Because the light has to stay on.

Let us begin.`,
      fr: `Chers collègues, avant d'ouvrir l'ordre du jour, je voudrais commencer par une question : pourquoi sommes-nous ici ?

Pas pourquoi nous sommes dans cette salle. Pourquoi nous faisons ce travail.

Quelque part dans notre région, ce soir, une jeune femme est en train d'accoucher. Sa sécurité et celle de son bébé dépendront d'une sage-femme, de fournitures, d'un système de référence, et de données qui ont indiqué à quelqu'un où se trouvaient les lacunes. C'est une chaîne, et elle n'est pas plus solide que son maillon le plus faible. Chaque maillon passe, à un moment donné, par un travail comme le nôtre.

Pensez à un phare. Il ne rencontre jamais les navires qu'il sauve. Il n'entend jamais leurs remerciements. Il garde simplement sa lumière allumée, nuit après nuit, parce que quelque part dans l'obscurité, un navire compte sur lui. Voilà ce que nous sommes. La plupart des personnes que nous servons ne connaîtront jamais nos noms. Elles sauront seulement que la lumière était allumée.

L'UNFPA existe pour bâtir un monde où chaque grossesse est désirée, chaque accouchement sans danger et le potentiel de chaque jeune pleinement réalisé. Trois promesses. Pas des slogans : des promesses.

Alors cette semaine, quand les présentations s'allongeront et que les débats s'essouffleront, revenez à cette question. Pourquoi sommes-nous ici ? Parce que la lumière doit rester allumée.

Commençons.`
    },
    quotes: q("unfpa", "sinekWhy"),
    analogies: [
      { en: "A lighthouse: it never meets the ships it saves, but keeps its light on because someone in the dark is counting on it.", fr: "Le phare : il ne rencontre jamais les navires qu'il sauve, mais garde sa lumière allumée parce que quelqu'un, dans l'obscurité, compte sur lui." },
      { en: "A chain: maternal health is only as strong as its weakest link, from midwife to supplies to data.", fr: "La chaîne : la santé maternelle n'est pas plus solide que son maillon le plus faible, de la sage-femme aux fournitures et aux données." }
    ],
    devices: ["question", "story", "metaphor", "three", "callback"],
    delivery: {
      en: ["Pause for three full seconds after \"why are we here?\"", "Slow down and lower your voice for the lighthouse image.", "Say the three promises one per breath, with a short pause after each."],
      fr: ["Marquez une pause de trois secondes après « pourquoi sommes-nous ici ? ».", "Ralentissez et baissez la voix pour l'image du phare.", "Prononcez les trois promesses une par respiration, avec une courte pause après chacune."]
    },
    cta: { en: "Write your own one-line answer to \"why are we here?\" and share it at the end of the day.", fr: "Écrivez en une ligne votre réponse à « pourquoi sommes-nous ici ? » et partagez-la en fin de journée." },
    reflect: { en: "Who, specifically, benefits when you do your job well this week?", fr: "Qui, précisément, bénéficie de votre travail bien fait cette semaine ?" }
  },
  {
    id: "s02", theme: "purpose",
    title: { en: "One Step, Then the Next", fr: "Un pas, puis le suivant" },
    occasion: { en: "Launching a long, multi-year programme", fr: "Lancement d'un programme pluriannuel" },
    key: { en: "Big goals are reached through small, concrete first steps taken now.", fr: "Les grands objectifs s'atteignent par de petits premiers pas concrets, faits maintenant." },
    text: {
      en: `Today we launch a programme that will run for five years. From where we stand, five years can feel impossible.

So let me borrow some very old advice. A journey of a thousand miles begins with a single step. Not with a perfect plan. Not with every risk solved. With one step.

When you climb a hill, you do not stare at the summit every few seconds. You look at the next stone, then the next. The summit takes care of itself.

Nelson Mandela understood this better than most. After climbing a great hill, he wrote, one only finds that there are many more hills to climb. He did not write it to discourage us. He wrote it so we would pack for a long walk.

So here is what I ask of you. Define the first step for your part of this programme. Make it small enough to take this week. Then take it, and tell the team when you have.

Five years is only a long line of single steps. Let us take the first one together.`,
      fr: `Aujourd'hui, nous lançons un programme qui durera cinq ans. D'ici, cinq ans peuvent sembler impossibles.

Alors permettez-moi d'emprunter un très vieux conseil. Un voyage de mille lieues commence par un premier pas. Pas par un plan parfait. Pas par la résolution de tous les risques. Par un pas.

Quand on gravit une colline, on ne fixe pas le sommet toutes les deux secondes. On regarde la prochaine pierre, puis la suivante. Le sommet vient de lui-même.

Nelson Mandela le savait mieux que quiconque. Après avoir gravi une haute colline, écrivait-il, on découvre qu'il reste beaucoup d'autres collines à gravir. Il ne l'a pas écrit pour nous décourager. Il l'a écrit pour que nous nous préparions à une longue marche.

Voici donc ce que je vous demande. Définissez le premier pas de votre partie du programme. Rendez-le assez petit pour le faire cette semaine. Puis faites-le, et dites-le à l'équipe.

Cinq ans, ce n'est qu'une longue suite de premiers pas. Faisons le premier ensemble.`
    },
    quotes: q("laoTzu", "mandelaHills"),
    analogies: [
      { en: "Climbing a hill: look at the next stone, not the summit, and the summit takes care of itself.", fr: "Gravir une colline : regarder la prochaine pierre, pas le sommet, et le sommet vient de lui-même." },
      { en: "Packing for a long walk: knowing the road is long is a reason to prepare, not to give up.", fr: "Se préparer pour une longue marche : savoir que la route est longue est une raison de se préparer, pas d'abandonner." }
    ],
    devices: ["repetition", "antithesis", "story", "cta"],
    delivery: {
      en: ["Say \"Not with a perfect plan. Not with every risk solved.\" slowly, with a pause between them.", "Smile slightly on \"pack for a long walk\" to keep the tone hopeful.", "Make eye contact around the room on the final sentence."],
      fr: ["Dites « Pas par un plan parfait. Pas par la résolution de tous les risques. » lentement, avec une pause entre les deux.", "Souriez légèrement sur « une longue marche » pour garder un ton d'espoir.", "Regardez l'ensemble de la salle sur la dernière phrase."]
    },
    cta: { en: "Name your first step for this programme, small enough to complete this week, and report back when it is done.", fr: "Nommez votre premier pas pour ce programme, assez petit pour être fait cette semaine, et rendez compte une fois accompli." },
    reflect: { en: "What is the smallest step that would make real progress on your biggest goal?", fr: "Quel est le plus petit pas qui ferait vraiment progresser votre objectif le plus important ?" }
  },
  {
    id: "s03", theme: "purpose",
    title: { en: "Draw the Building First", fr: "Dessinons d'abord le bâtiment" },
    occasion: { en: "A strategy or visioning session", fr: "Séance de stratégie ou de vision" },
    key: { en: "A clear, concrete picture of success makes the plan obvious.", fr: "Une image claire et concrète de la réussite rend le plan évident." },
    text: {
      en: `Every building you have ever walked into existed twice. First on an architect's drawing, then in brick and steel. Nobody pours concrete and hopes a hospital appears.

Vision works the same way. Before a country has a working civil registration system, before every district has the data it needs, someone has to see it clearly enough to draw it.

That is our job today. Not to describe the problems again; we know them by heart. Our job is to draw the building.

Myles Munroe put it bluntly: the greatest tragedy in life is not death, but a life without a purpose. I would add that a team without a picture of where it is going works very hard and arrives nowhere.

So let us describe, in concrete terms, what this region looks like in 2030 if we succeed. What does a mother see when she walks into a clinic? What does a planner see on her screen? What does a young man see when he thinks about his future?

When the picture is clear, the plan becomes obvious. When the picture is blurred, no plan will save us.

Let us draw the building first.`,
      fr: `Chaque bâtiment dans lequel vous êtes entré a existé deux fois. D'abord sur le plan d'un architecte, ensuite en briques et en acier. Personne ne coule du béton en espérant qu'un hôpital apparaisse.

La vision fonctionne de la même façon. Avant qu'un pays dispose d'un état civil qui fonctionne, avant que chaque district ait les données dont il a besoin, quelqu'un doit le voir assez clairement pour le dessiner.

C'est notre travail aujourd'hui. Pas de décrire encore les problèmes : nous les connaissons par cœur. Notre travail est de dessiner le bâtiment.

Myles Munroe l'a dit sans détour : la plus grande tragédie de la vie n'est pas la mort, mais une vie sans but. J'ajouterais qu'une équipe sans image de sa destination travaille très dur et n'arrive nulle part.

Décrivons donc, concrètement, à quoi ressemble cette région en 2030 si nous réussissons. Que voit une mère en entrant dans un centre de santé ? Que voit une planificatrice sur son écran ? Que voit un jeune homme quand il pense à son avenir ?

Quand l'image est claire, le plan devient évident. Quand l'image est floue, aucun plan ne nous sauvera.

Dessinons d'abord le bâtiment.`
    },
    quotes: q("munroe", "hammarskjold"),
    analogies: [
      { en: "The architect's drawing: every building exists first on paper, then in brick and steel.", fr: "Le plan de l'architecte : chaque bâtiment existe d'abord sur papier, puis en briques et en acier." },
      { en: "A camera's focus: when the picture is sharp the plan is obvious; when it is blurred, no plan will help.", fr: "La mise au point d'un appareil photo : quand l'image est nette, le plan est évident ; quand elle est floue, aucun plan n'aide." }
    ],
    devices: ["metaphor", "question", "antithesis", "callback"],
    delivery: {
      en: ["Open slowly; let \"existed twice\" land before continuing.", "Ask the three \"What does... see?\" questions with a rising, curious tone and a pause after each.", "Deliver the last line firmly and stop; do not add anything after it."],
      fr: ["Commencez lentement ; laissez « a existé deux fois » faire son effet avant de poursuivre.", "Posez les trois questions « Que voit… ? » sur un ton curieux, avec une pause après chacune.", "Prononcez la dernière phrase avec fermeté et arrêtez-vous ; n'ajoutez rien."]
    },
    cta: { en: "In groups, write five sentences describing success in 2030 as concretely as a photograph.", fr: "En groupes, rédigez cinq phrases décrivant la réussite en 2030 aussi concrètement qu'une photographie." },
    reflect: { en: "Can you describe what success in your role looks like in a way someone could photograph?", fr: "Pouvez-vous décrire la réussite dans votre rôle de façon qu'on puisse la photographier ?" }
  },
  {
    id: "s04", theme: "purpose",
    title: { en: "Every Number Has a Name", fr: "Chaque chiffre a un nom" },
    occasion: { en: "A data review or monitoring and evaluation workshop", fr: "Revue de données ou atelier de suivi et d'évaluation" },
    key: { en: "Data is how the people we serve speak to us when they are not in the room.", fr: "Les données sont la façon dont les personnes que nous servons nous parlent quand elles ne sont pas dans la salle." },
    text: {
      en: `Look at this number: four hundred and twelve. On a slide, it is just a figure in a table. Maternal deaths, one district, one year.

But four hundred and twelve is not a number. It is four hundred and twelve names. Four hundred and twelve families who set a place at the table for someone who never came home.

People sometimes think monitoring and evaluation is the cold part of our work. I think it is the opposite. Data is how the people we serve speak to us when they are not in the room.

A map is not the territory, but without a map you cannot find your way. Our indicators are the map. They are imperfect, they arrive late, and sometimes they are wrong. They are still the best way we have to see where help is needed, and whether it arrived.

Kofi Annan said that knowledge is power, that information is liberating, and that education is the premise of progress. Accurate data is all three.

So when you clean a dataset late at night, when you chase a missing report for the third time, remember what you are really doing. You are making sure a name is counted. Because what is not counted is not seen, and what is not seen is not funded.

Behind every number, a name. Let us treat it that way.`,
      fr: `Regardez ce chiffre : quatre cent douze. Sur une diapositive, ce n'est qu'un nombre dans un tableau. Des décès maternels, un district, une année.

Mais quatre cent douze n'est pas un nombre. Ce sont quatre cent douze noms. Quatre cent douze familles qui ont dressé le couvert pour quelqu'un qui n'est jamais rentré.

On pense parfois que le suivi et l'évaluation sont la partie froide de notre travail. Je pense que c'est l'inverse. Les données sont la façon dont les personnes que nous servons nous parlent quand elles ne sont pas dans la salle.

La carte n'est pas le territoire, mais sans carte, on ne trouve pas son chemin. Nos indicateurs sont la carte. Ils sont imparfaits, ils arrivent tard, et parfois ils se trompent. Ils restent le meilleur moyen de voir où l'aide est nécessaire, et si elle est arrivée.

Kofi Annan disait que le savoir est pouvoir, que l'information libère et que l'éducation est la condition du progrès. Des données exactes sont les trois à la fois.

Alors quand vous nettoyez une base de données tard le soir, quand vous relancez un rapport manquant pour la troisième fois, souvenez-vous de ce que vous faites vraiment. Vous faites en sorte qu'un nom soit compté. Car ce qui n'est pas compté n'est pas vu, et ce qui n'est pas vu n'est pas financé.

Derrière chaque chiffre, un nom. Traitons-le ainsi.`
    },
    quotes: q("annan"),
    analogies: [
      { en: "The map and the territory: indicators are an imperfect map, but without one you cannot find your way.", fr: "La carte et le territoire : les indicateurs sont une carte imparfaite, mais sans elle on ne trouve pas son chemin." },
      { en: "Data as a voice: it is how communities speak to us when they are not in the room.", fr: "Les données comme une voix : c'est ainsi que les communautés nous parlent quand elles ne sont pas dans la salle." }
    ],
    devices: ["story", "repetition", "antithesis", "callback"],
    delivery: {
      en: ["Show the number on a slide and say nothing for two seconds before you start.", "Slow right down on \"never came home\"; let the silence after it do the work.", "Say \"not counted... not seen... not funded\" as three distinct steps, each a little louder."],
      fr: ["Affichez le chiffre et restez silencieux deux secondes avant de commencer.", "Ralentissez nettement sur « jamais rentré » ; laissez le silence qui suit faire son effet.", "Dites « pas compté… pas vu… pas financé » en trois temps, chacun un peu plus fort."]
    },
    cta: { en: "For one indicator you manage, write down who it represents and one decision it should inform this year.", fr: "Pour un indicateur que vous gérez, notez qui il représente et une décision qu'il devrait éclairer cette année." },
    reflect: { en: "Which group in your data is most likely to be missing, and how could you count them?", fr: "Quel groupe risque le plus de manquer dans vos données, et comment pourriez-vous le compter ?" }
  },
  {
    id: "s05", theme: "purpose",
    title: { en: "Face Forward", fr: "Regardons devant nous" },
    occasion: { en: "After a restructuring, budget cut or difficult change", fr: "Après une restructuration, des coupes budgétaires ou un changement difficile" },
    key: { en: "Acknowledge what was lost, then put your energy into what is still in your hands.", fr: "Reconnaître ce qui a été perdu, puis mettre son énergie dans ce qui reste entre nos mains." },
    text: {
      en: `The last months have been hard. The restructuring, the budget cuts, the colleagues who have left. It is natural to keep looking back at what we lost.

But think about driving. The rear-view mirror is small for a reason. You need it, you check it, but if you stare into it, you crash. The windscreen is large because the road ahead is where you are going.

In 1960, Kwame Nkrumah declared that his country faced neither East nor West: it faced forward. He was speaking about a nation choosing its own path. I think the same words fit a team after a difficult change.

So here is my proposal. We will use this meeting to name honestly what we lost. Then we turn around.

What is still in our hands? Our skills. Our partners. Our mandate. And the women and young people who need us exactly as much as they did last year.

We cannot control budget decisions made in capitals. We can control the quality of the next report, the next workshop, the next conversation with a ministry.

Mirror checked. Now, eyes on the road. Let us face forward.`,
      fr: `Ces derniers mois ont été difficiles. La restructuration, les coupes budgétaires, les collègues qui sont partis. Il est naturel de continuer à regarder ce que nous avons perdu.

Mais pensez à la conduite. Le rétroviseur est petit pour une bonne raison. Vous en avez besoin, vous le consultez, mais si vous le fixez, vous avez un accident. Le pare-brise est grand parce que la route devant vous est celle que vous allez prendre.

En 1960, Kwame Nkrumah déclarait que son pays n'était tourné ni vers l'Est ni vers l'Ouest : il regardait devant lui. Il parlait d'une nation choisissant sa propre voie. Je crois que ces mots conviennent aussi à une équipe après un changement difficile.

Voici donc ma proposition. Nous allons consacrer cette réunion à nommer honnêtement ce que nous avons perdu. Ensuite, nous nous retournerons.

Qu'est-ce qui reste entre nos mains ? Nos compétences. Nos partenaires. Notre mandat. Et les femmes et les jeunes qui ont besoin de nous exactement autant que l'an dernier.

Nous ne contrôlons pas les décisions budgétaires prises dans les capitales. Nous contrôlons la qualité du prochain rapport, du prochain atelier, de la prochaine discussion avec un ministère.

Rétroviseur consulté. Maintenant, les yeux sur la route. Regardons devant nous.`
    },
    quotes: q("nkrumah", "robbins"),
    analogies: [
      { en: "The rear-view mirror and the windscreen: check the past, but stare at it and you crash.", fr: "Le rétroviseur et le pare-brise : consultez le passé, mais si vous le fixez, vous avez un accident." }
    ],
    devices: ["metaphor", "three", "antithesis", "cta"],
    delivery: {
      en: ["Start in a calm, low voice; acknowledge the difficulty sincerely before any optimism.", "Pause before \"Then we turn around\" and physically turn your body slightly.", "Give the final three short sentences a steady, rising energy."],
      fr: ["Commencez d'une voix calme et grave ; reconnaissez sincèrement la difficulté avant tout optimisme.", "Marquez une pause avant « Ensuite, nous nous retournerons » et pivotez légèrement.", "Donnez aux trois dernières phrases courtes une énergie régulière et montante."]
    },
    cta: { en: "List what is still in your control this quarter, and choose one item to improve first.", fr: "Listez ce qui reste sous votre contrôle ce trimestre, et choisissez un élément à améliorer en premier." },
    reflect: { en: "What have you been looking at in the rear-view mirror for too long?", fr: "Que regardez-vous depuis trop longtemps dans le rétroviseur ?" }
  },
  {
    id: "s06", theme: "resilience",
    title: { en: "Be the River", fr: "Soyons la rivière" },
    occasion: { en: "When a project is blocked or an approval is delayed", fr: "Quand un projet est bloqué ou qu'une approbation tarde" },
    key: { en: "Every obstacle carries an instruction; persistence finds the way around.", fr: "Chaque obstacle contient une leçon ; la persévérance trouve le chemin." },
    text: {
      en: `Have you ever watched a river meet a rock? The river does not argue with the rock. It does not stop and wait for the rock to move. It goes around, over, underneath. And over time, it shapes the rock.

Our project is blocked. The approval we needed has been delayed again, and it is frustrating. I feel it too.

Nearly two thousand years ago, the Roman emperor Marcus Aurelius wrote in his private journal: what stands in the way becomes the way. He meant that every obstacle carries an instruction. It tells us what we must learn, who we must persuade, and which route we have not yet tried.

When you miss a turn while driving, the map on your phone does not give up. It simply says: recalculating. That is our word for this week.

So let us ask the obstacle what it is teaching us. Do we need a different champion inside the ministry? A smaller pilot that can go ahead without the full approval? Better evidence for the sceptics?

Three options, three owners, by Friday.

The river does not win by force. It wins by persistence, and by finding the gap. Let us be the river.`,
      fr: `Avez-vous déjà observé une rivière rencontrer un rocher ? La rivière ne discute pas avec le rocher. Elle ne s'arrête pas en attendant qu'il bouge. Elle passe autour, par-dessus, par-dessous. Et avec le temps, elle façonne le rocher.

Notre projet est bloqué. L'approbation dont nous avions besoin a encore été retardée, et c'est frustrant. Je le ressens aussi.

Il y a près de deux mille ans, l'empereur romain Marc Aurèle écrivait dans son journal intime : ce qui barre le chemin devient le chemin. Il voulait dire que chaque obstacle contient une leçon. Il nous dit ce que nous devons apprendre, qui nous devons convaincre, et quelle route nous n'avons pas encore essayée.

Quand vous manquez une sortie en voiture, l'application de navigation ne renonce pas. Elle dit simplement : nouvel itinéraire. Ce sera notre mot de la semaine.

Demandons donc à l'obstacle ce qu'il nous apprend. Avons-nous besoin d'un autre allié au sein du ministère ? D'un projet pilote plus modeste qui peut avancer sans l'approbation complète ? De meilleures données pour convaincre les sceptiques ?

Trois options, trois responsables, d'ici vendredi.

La rivière ne gagne pas par la force. Elle gagne par la persévérance, et en trouvant la faille. Soyons la rivière.`
    },
    quotes: q("aurelius", "holiday"),
    analogies: [
      { en: "The river and the rock: it does not argue or wait; it goes around and, over time, shapes the rock.", fr: "La rivière et le rocher : elle ne discute pas et n'attend pas ; elle contourne et, avec le temps, façonne le rocher." },
      { en: "\"Recalculating\": a navigation app does not give up after a missed turn; it finds a new route.", fr: "« Nouvel itinéraire » : une application de navigation ne renonce pas après une sortie manquée ; elle trouve une autre route." }
    ],
    devices: ["metaphor", "question", "three", "callback", "cta"],
    delivery: {
      en: ["Open with genuine curiosity, as if asking a real question.", "Acknowledge frustration in a lower, slower voice; it builds trust.", "Say \"Three options, three owners, by Friday\" briskly, like a decision."],
      fr: ["Ouvrez avec une vraie curiosité, comme si vous posiez une vraie question.", "Reconnaissez la frustration d'une voix plus grave et plus lente ; cela crée la confiance.", "Dites « Trois options, trois responsables, d'ici vendredi » d'un ton vif, comme une décision."]
    },
    cta: { en: "Agree three alternative routes around the blockage, each with an owner and a Friday deadline.", fr: "Convenez de trois chemins alternatifs pour contourner le blocage, chacun avec un responsable et une échéance vendredi." },
    reflect: { en: "What is the obstacle in front of you trying to teach you?", fr: "Qu'est-ce que l'obstacle devant vous essaie de vous apprendre ?" }
  },
  {
    id: "s07", theme: "resilience",
    title: { en: "Look Up, Get Up", fr: "Lever les yeux, se relever" },
    occasion: { en: "After a rejected proposal or lost funding bid", fr: "Après une proposition rejetée ou un financement perdu" },
    key: { en: "A no is information, not a verdict; the work you did becomes roots for the next try.", fr: "Un refus est une information, pas un verdict ; le travail accompli devient la racine de la prochaine tentative." },
    text: {
      en: `We did not get the grant. Two months of work, late nights, a proposal we were proud of, and the answer was no.

I want to say three things about that.

First: it hurts, and that is fine. Disappointment means we cared.

Second: a no is information, not a verdict. Les Brown, who was written off as a poor learner at school and went on to become one of the best-known speakers in the world, likes to say that when life knocks you down, try to land on your back, because if you can look up, you can get up.

So let us look up. What did the reviewers tell us? Where was our evidence thin? Who won, and what did they do differently?

Third: think of a seed in the ground. From above, it looks as if nothing is happening. Underneath, it is putting down roots. This proposal is not wasted. Its analysis, its partnerships and its budget logic are our roots for the next call.

So: a short debrief on Thursday, a list of lessons, and a target for the next opportunity.

We were knocked down. We are looking up. Now, we get up.`,
      fr: `Nous n'avons pas obtenu le financement. Deux mois de travail, des soirées tardives, une proposition dont nous étions fiers, et la réponse a été non.

Je voudrais dire trois choses à ce sujet.

Premièrement : cela fait mal, et c'est normal. La déception prouve que cela comptait pour nous.

Deuxièmement : un refus est une information, pas un verdict. Les Brown, que l'on avait jugé mauvais élève à l'école et qui est devenu l'un des conférenciers les plus connus au monde, aime dire que lorsque la vie vous met à terre, essayez de tomber sur le dos, car si vous pouvez lever les yeux, vous pouvez vous relever.

Alors levons les yeux. Que nous ont dit les évaluateurs ? Où nos données étaient-elles faibles ? Qui a gagné, et qu'a-t-il fait différemment ?

Troisièmement : pensez à une graine dans la terre. Vu d'en haut, rien ne semble se passer. En dessous, elle développe ses racines. Cette proposition n'est pas perdue. Son analyse, ses partenariats et sa logique budgétaire sont nos racines pour le prochain appel.

Donc : un court débriefing jeudi, une liste de leçons, et une cible pour la prochaine occasion.

Nous avons été mis à terre. Nous levons les yeux. Maintenant, nous nous relevons.`
    },
    quotes: q("lesbrown", "mlkForward"),
    analogies: [
      { en: "Landing on your back: if you can look up, you can get up.", fr: "Tomber sur le dos : si vous pouvez lever les yeux, vous pouvez vous relever." },
      { en: "A seed underground: nothing seems to happen above, but roots are growing below.", fr: "La graine sous terre : rien ne semble se passer en surface, mais les racines poussent en dessous." }
    ],
    devices: ["three", "story", "question", "callback", "cta"],
    delivery: {
      en: ["Do not rush the opening; name the disappointment plainly before anything else.", "Count \"First... Second... Third\" on your fingers so the structure is visible.", "End with three short sentences, each more energetic than the last."],
      fr: ["Ne précipitez pas l'ouverture ; nommez simplement la déception avant toute chose.", "Comptez « Premièrement… Deuxièmement… Troisièmement » sur vos doigts pour rendre la structure visible.", "Terminez par trois phrases courtes, chacune plus énergique que la précédente."]
    },
    cta: { en: "Hold a 45-minute debrief: what reviewers said, where evidence was thin, what the winner did differently.", fr: "Organisez un débriefing de 45 minutes : ce qu'ont dit les évaluateurs, où les données étaient faibles, ce que le lauréat a fait différemment." },
    reflect: { en: "What \"no\" in your career turned out to be useful information?", fr: "Quel « non » dans votre carrière s'est révélé être une information utile ?" }
  },
  {
    id: "s08", theme: "resilience",
    title: { en: "The Power of \"Not Yet\"", fr: "La force du « pas encore »" },
    occasion: { en: "When the team is learning a difficult new skill or system", fr: "Quand l'équipe apprend une compétence ou un système difficile" },
    key: { en: "Ability is built, not fixed: add \"yet\" and take the next step.", fr: "Les capacités se construisent, elles ne sont pas figées : ajoutez « pas encore » et faites le pas suivant." },
    text: {
      en: `When a child learns to walk, she falls. A lot. Nobody watching says, "Well, she is just not a walker." We say, "Not yet." And we hold out our hands.

Somewhere on the way to adulthood, we stop giving ourselves that grace. We try something new, a new data platform, a presentation in our second language, a negotiation with a minister, and when it goes badly we decide: I am not good at this.

The psychologist Carol Dweck offers a better word: yet. I am not good at this yet. Her research shows that people who see ability as something you build, rather than something you are born with, take on harder challenges and recover faster from mistakes. In other words, skill is a muscle, not a birthmark.

Here is what that looks like in our team. When someone says "I can't", we will add "yet" and ask: what is the next step? When we review work, we will praise the strategy and the effort, not only the result. And when we make mistakes, and we will, we will treat them as information.

Becoming is better than being, Dweck writes.

So this month, pick one thing you are not good at. Yet. And take one step towards it.`,
      fr: `Quand un enfant apprend à marcher, il tombe. Beaucoup. Personne ne dit : « Bon, il n'est pas fait pour marcher. » On dit : « Pas encore. » Et on lui tend les mains.

Quelque part sur le chemin de l'âge adulte, nous cessons de nous accorder cette indulgence. Nous essayons quelque chose de nouveau, une nouvelle plateforme de données, une présentation dans notre deuxième langue, une négociation avec un ministre, et quand cela se passe mal, nous concluons : je ne suis pas doué pour cela.

La psychologue Carol Dweck propose un meilleur mot : encore. Je ne suis pas encore doué pour cela. Ses recherches montrent que les personnes qui voient les capacités comme quelque chose qui se construit, plutôt que comme un don de naissance, relèvent des défis plus difficiles et se remettent plus vite de leurs erreurs. Autrement dit, la compétence est un muscle, pas une tache de naissance.

Voici ce que cela signifie pour notre équipe. Quand quelqu'un dit « je n'y arrive pas », nous ajouterons « pas encore » et nous demanderons : quelle est la prochaine étape ? Quand nous examinerons le travail, nous saluerons la stratégie et l'effort, pas seulement le résultat. Et quand nous ferons des erreurs, et nous en ferons, nous les traiterons comme des informations.

Devenir vaut mieux qu'être, écrit Dweck.

Alors ce mois-ci, choisissez une chose pour laquelle vous n'êtes pas doué. Pas encore. Et faites un pas vers elle.`
    },
    quotes: q("dweck", "eleanor"),
    analogies: [
      { en: "A child learning to walk: we say \"not yet\" and hold out our hands, never \"she is not a walker\".", fr: "L'enfant qui apprend à marcher : on dit « pas encore » et on lui tend les mains, jamais « il n'est pas fait pour marcher »." },
      { en: "Skill is a muscle, not a birthmark: it grows when stretched.", fr: "La compétence est un muscle, pas une tache de naissance : elle grandit quand on la sollicite." }
    ],
    devices: ["story", "repetition", "antithesis", "cta"],
    delivery: {
      en: ["Use a warm, slightly playful tone for the child-learning-to-walk image.", "Isolate the word \"yet\" with a pause before and after it each time.", "Say \"a muscle, not a birthmark\" slowly; it is the line people will remember."],
      fr: ["Adoptez un ton chaleureux, un peu enjoué, pour l'image de l'enfant qui apprend à marcher.", "Isolez « encore » par une pause avant et après, à chaque fois.", "Dites « un muscle, pas une tache de naissance » lentement ; c'est la phrase qu'on retiendra."]
    },
    cta: { en: "Write one skill you are \"not good at yet\" and the first concrete step to learn it this month.", fr: "Notez une compétence que vous ne maîtrisez « pas encore » et la première étape concrète pour l'apprendre ce mois-ci." },
    reflect: { en: "Where are you treating a skill as a birthmark instead of a muscle?", fr: "Où traitez-vous une compétence comme une tache de naissance plutôt qu'un muscle ?" }
  },
  {
    id: "s09", theme: "resilience",
    title: { en: "Replant After the Storm", fr: "Replanter après la tempête" },
    occasion: { en: "Resuming services after a humanitarian crisis", fr: "Reprise des services après une crise humanitaire" },
    key: { en: "Rebuild step by step, starting with what saves lives, and look after each other.", fr: "Reconstruire pas à pas, en commençant par ce qui sauve des vies, et prendre soin les uns des autres." },
    text: {
      en: `Farmers in the Sahel know something about storms. When the first heavy rain comes, it can wash away seedlings and flood the fields. But no farmer stops planting because of one storm. The rain that floods the field is the same rain that will bring the harvest.

Our region has just been through a storm. Health facilities closed, supply chains broke, and colleagues worked in conditions none of us would wish on anyone.

Now comes the harder part: rebuilding after the cameras have gone.

Nelson Mandela wrote that after climbing a great hill, one only finds that there are many more hills to climb. Recovery is like that. Every service we restore reveals the next gap.

So we will rebuild the way a farmer replants: field by field. First, the services that save lives: emergency obstetric care, family planning supplies, protection for women and girls. Then, the systems that keep them running. Then, the data that tells us what we have missed.

And we will look after each other. An exhausted team cannot rebuild a health system.

The storm was not our choice. The replanting is. Let us replant.`,
      fr: `Les agriculteurs du Sahel connaissent les tempêtes. Quand arrive la première grosse pluie, elle peut emporter les jeunes pousses et inonder les champs. Mais aucun agriculteur ne cesse de planter à cause d'une tempête. La pluie qui inonde le champ est la même qui apportera la récolte.

Notre région vient de traverser une tempête. Des centres de santé ont fermé, des chaînes d'approvisionnement se sont rompues, et des collègues ont travaillé dans des conditions que nous ne souhaiterions à personne.

Vient maintenant la partie la plus difficile : reconstruire une fois les caméras parties.

Nelson Mandela écrivait qu'après avoir gravi une haute colline, on découvre qu'il reste beaucoup d'autres collines à gravir. Le relèvement est ainsi. Chaque service rétabli révèle la lacune suivante.

Nous allons donc reconstruire comme un agriculteur replante : champ par champ. D'abord, les services qui sauvent des vies : les soins obstétricaux d'urgence, les produits de planification familiale, la protection des femmes et des filles. Ensuite, les systèmes qui les font fonctionner. Enfin, les données qui nous disent ce que nous avons manqué.

Et nous prendrons soin les uns des autres. Une équipe épuisée ne peut pas reconstruire un système de santé.

La tempête n'était pas notre choix. Replanter l'est. Replantons.`
    },
    quotes: q("mandelaHills", "tutu"),
    analogies: [
      { en: "Replanting after the first rains: the rain that floods the field is the same rain that brings the harvest.", fr: "Replanter après les premières pluies : la pluie qui inonde le champ est la même qui apporte la récolte." },
      { en: "Field by field: recovery happens in sequence, not all at once.", fr: "Champ par champ : le relèvement se fait par étapes, pas d'un seul coup." }
    ],
    devices: ["metaphor", "three", "antithesis", "cta"],
    delivery: {
      en: ["Speak the first paragraph slowly, as a story, not a lecture.", "Acknowledge colleagues' hardship with eye contact and a pause.", "Make the final four sentences short and decisive."],
      fr: ["Prononcez le premier paragraphe lentement, comme un récit, pas un cours.", "Reconnaissez les épreuves des collègues en les regardant et en marquant une pause.", "Gardez les quatre dernières phrases courtes et affirmées."]
    },
    cta: { en: "Agree the first three life-saving services to restore, with owners and dates, and one team well-being measure.", fr: "Convenez des trois premiers services vitaux à rétablir, avec responsables et dates, et d'une mesure pour le bien-être de l'équipe." },
    reflect: { en: "What is the single most important thing to restore first in your area of work?", fr: "Quelle est la chose la plus importante à rétablir en premier dans votre domaine ?" }
  },
  {
    id: "s10", theme: "resilience",
    title: { en: "In the Arena", fr: "Dans l'arène" },
    occasion: { en: "Before presenting difficult findings to a critical audience", fr: "Avant de présenter des conclusions difficiles à un public critique" },
    key: { en: "Listen to critics, learn from them, but do not shrink from honest work.", fr: "Écouter les critiques, en apprendre, mais ne pas se dérober face à un travail honnête." },
    text: {
      en: `Tomorrow we present our evaluation findings to the steering committee, and some of them will not like what they hear. There will be critics.

More than a hundred years ago, Theodore Roosevelt gave a speech in Paris that people still quote. It is not the critic who counts, he said, but the one who is actually in the arena, whose face is marred by dust and sweat, who strives, who makes mistakes, and who tries again.

Think of a football match. Thousands of people in the stands know exactly how the striker should have taken that shot. Not one of them is on the pitch. The player who misses is still braver than the critic who never plays.

We are on the pitch. We did the fieldwork. We cleaned the data. We wrote findings that are honest, even when they are uncomfortable. That is the job.

So tomorrow, listen to every criticism carefully. Some of it will make our work better, and we will say thank you. But do not shrink. Do not apologise for the truth.

Stand up straight. Speak clearly. We have earned our place in the arena.`,
      fr: `Demain, nous présenterons nos conclusions d'évaluation au comité de pilotage, et certaines déplairont. Il y aura des critiques.

Il y a plus de cent ans, Theodore Roosevelt prononçait à Paris un discours que l'on cite encore. Ce n'est pas le critique qui compte, disait-il, mais celui qui est réellement dans l'arène, le visage couvert de poussière et de sueur, qui se bat, qui se trompe, et qui recommence.

Pensez à un match de football. Des milliers de personnes dans les tribunes savent exactement comment l'attaquant aurait dû tirer. Aucune d'entre elles n'est sur le terrain. Le joueur qui rate reste plus courageux que le critique qui ne joue jamais.

Nous sommes sur le terrain. Nous avons fait le travail de terrain. Nous avons nettoyé les données. Nous avons rédigé des conclusions honnêtes, même quand elles dérangent. C'est notre travail.

Alors demain, écoutez chaque critique avec attention. Certaines amélioreront notre travail, et nous dirons merci. Mais ne vous effacez pas. Ne vous excusez pas de dire la vérité.

Tenez-vous droit. Parlez clairement. Nous avons mérité notre place dans l'arène.`
    },
    quotes: q("roosevelt", "mobama"),
    analogies: [
      { en: "The arena: what counts is the person striving in the dust, not the critic outside.", fr: "L'arène : ce qui compte, c'est celui qui se bat dans la poussière, pas le critique à l'extérieur." },
      { en: "The football striker and the stands: the player who misses is braver than the spectator who never plays.", fr: "L'attaquant et les tribunes : le joueur qui rate est plus courageux que le spectateur qui ne joue jamais." }
    ],
    devices: ["story", "metaphor", "anaphora", "cta"],
    delivery: {
      en: ["Keep your voice low and steady; this speech is about calm confidence, not anger.", "Say \"We are on the pitch\" and pause, then list the work done in a firm rhythm.", "On \"Stand up straight\", physically straighten your posture as you say it."],
      fr: ["Gardez une voix grave et posée : ce discours parle de confiance tranquille, pas de colère.", "Dites « Nous sommes sur le terrain », marquez une pause, puis énumérez le travail accompli sur un rythme ferme.", "Sur « Tenez-vous droit », redressez réellement votre posture."]
    },
    cta: { en: "Prepare answers to the five toughest questions you expect, and rehearse them out loud with a colleague.", fr: "Préparez des réponses aux cinq questions les plus difficiles attendues, et répétez-les à voix haute avec un collègue." },
    reflect: { en: "Whose criticism do you take most seriously, and why?", fr: "Quelles critiques prenez-vous le plus au sérieux, et pourquoi ?" }
  },
  {
    id: "s11", theme: "discipline",
    title: { en: "Drop by Drop", fr: "Goutte à goutte" },
    occasion: { en: "Launching personal development plans", fr: "Lancement des plans de développement personnel" },
    key: { en: "Small daily practices, repeated, produce results no single effort can.", fr: "De petites pratiques quotidiennes, répétées, produisent des résultats qu'aucun effort isolé ne peut atteindre." },
    text: {
      en: `A drop of water has no power to break a stone. And yet, given enough years, drops of water carve canyons. Not because they are strong. Because they keep falling.

Personal development works the same way. Nobody becomes a confident speaker in one workshop, or a strategic leader in one course. You become those things the way a canyon is carved: one drop at a time.

Jim Rohn called discipline the bridge between goals and accomplishment. I like that image. Your goals are on one bank of the river, your results on the other, and the bridge is built from very ordinary things: ten minutes of reading, a daily voice exercise, a weekly review of your plan.

Here is the hard truth: small things are easy to do, and just as easy not to do. Skipping them once costs nothing. Skipping them for a year costs everything.

Think of a savings account. A small deposit every day looks like nothing for months. Then compound interest starts to work, and the curve bends upward.

So choose your drops. Two or three small daily practices from your plan. Write them down. Track them for thirty days.

Drop by drop, we carve our way.`,
      fr: `Une goutte d'eau n'a pas le pouvoir de briser une pierre. Et pourtant, avec assez d'années, les gouttes d'eau creusent des canyons. Pas parce qu'elles sont fortes. Parce qu'elles continuent de tomber.

Le développement personnel fonctionne de la même façon. Personne ne devient un orateur assuré en un atelier, ni un leader stratégique en un cours. On le devient comme se creuse un canyon : goutte après goutte.

Jim Rohn appelait la discipline le pont entre les objectifs et les réalisations. J'aime cette image. Vos objectifs sont sur une rive, vos résultats sur l'autre, et le pont est fait de choses très ordinaires : dix minutes de lecture, un exercice vocal quotidien, un point hebdomadaire sur votre plan.

Voici la dure vérité : les petites choses sont faciles à faire, et tout aussi faciles à ne pas faire. Les sauter une fois ne coûte rien. Les sauter pendant un an coûte tout.

Pensez à un compte d'épargne. Un petit dépôt chaque jour ne ressemble à rien pendant des mois. Puis les intérêts composés font leur œuvre, et la courbe s'envole.

Choisissez donc vos gouttes. Deux ou trois petites pratiques quotidiennes tirées de votre plan. Écrivez-les. Suivez-les pendant trente jours.

Goutte à goutte, nous creusons notre chemin.`
    },
    quotes: q("rohnDisc", "duckworth"),
    analogies: [
      { en: "Drops of water carving a canyon: not strength, but persistence.", fr: "Les gouttes qui creusent un canyon : non pas la force, mais la persévérance." },
      { en: "Compound interest: small daily deposits look like nothing, until the curve bends upward.", fr: "Les intérêts composés : de petits dépôts quotidiens ne ressemblent à rien, jusqu'à ce que la courbe s'envole." },
      { en: "The bridge between two banks: goals on one side, results on the other, built from ordinary daily habits.", fr: "Le pont entre deux rives : les objectifs d'un côté, les résultats de l'autre, construit à partir d'habitudes quotidiennes ordinaires." }
    ],
    devices: ["metaphor", "antithesis", "three", "callback", "cta"],
    delivery: {
      en: ["Say \"Because they keep falling\" slowly, with a pause before it.", "Lean on the contrast \"costs nothing... costs everything\".", "Count the three practices on your fingers."],
      fr: ["Dites « Parce qu'elles continuent de tomber » lentement, avec une pause avant.", "Appuyez le contraste « ne coûte rien… coûte tout ».", "Comptez les trois pratiques sur vos doigts."]
    },
    cta: { en: "Choose two or three daily practices, write them down and track them for 30 days.", fr: "Choisissez deux ou trois pratiques quotidiennes, notez-les et suivez-les pendant 30 jours." },
    reflect: { en: "Which small habit, done daily for a year, would change your career most?", fr: "Quelle petite habitude, pratiquée chaque jour pendant un an, changerait le plus votre carrière ?" }
  },
  {
    id: "s12", theme: "discipline",
    title: { en: "Sharpen the Axe", fr: "Aiguiser la hache" },
    occasion: { en: "Protecting learning time when workload is heavy", fr: "Préserver du temps d'apprentissage malgré une forte charge de travail" },
    key: { en: "Time spent improving yourself makes every other task faster and better.", fr: "Le temps consacré à progresser rend toutes les autres tâches plus rapides et meilleures." },
    text: {
      en: `There is an old story about two woodcutters. One works all day without stopping. The other stops every hour for a few minutes. At the end of the day, the second has cut far more wood. The first asks how. "Every time I stopped," says the second, "I sharpened my axe."

Stephen Covey called this sharpening the saw. Jim Rohn put it even more directly: work harder on yourself than you do on your job.

In our offices, we are very good at chopping. We run from mission to meeting to report. We tell ourselves we are too busy to learn. But a blunt axe makes every task take longer.

So I want to protect time for sharpening. One hour a week, in the diary, for every person on this team. Read a module from the programme. Practise a presentation. Watch one of the talks in our Personal Development library. Ask a colleague for feedback.

If anyone asks what you are doing in that hour, tell them you are sharpening your axe. You will cut more wood next week because of it.

The busiest person in the forest is not always the most productive. Let us be the one who stops to sharpen.`,
      fr: `Une vieille histoire raconte celle de deux bûcherons. L'un travaille toute la journée sans s'arrêter. L'autre s'arrête quelques minutes toutes les heures. À la fin de la journée, le second a coupé bien plus de bois. Le premier lui demande comment. « Chaque fois que je m'arrêtais, répond le second, j'aiguisais ma hache. »

Stephen Covey appelait cela « aiguiser la scie ». Jim Rohn le disait plus directement encore : travaillez davantage sur vous-même que sur votre emploi.

Dans nos bureaux, nous savons très bien couper. Nous courons de mission en réunion et de réunion en rapport. Nous nous disons que nous sommes trop occupés pour apprendre. Mais une hache émoussée rallonge chaque tâche.

Je veux donc protéger du temps pour aiguiser. Une heure par semaine, dans l'agenda, pour chaque membre de l'équipe. Lire un module du programme. Répéter une présentation. Regarder une des interventions de notre bibliothèque de développement personnel. Demander un retour à un collègue.

Si quelqu'un vous demande ce que vous faites pendant cette heure, répondez que vous aiguisez votre hache. Vous couperez plus de bois la semaine suivante grâce à cela.

La personne la plus occupée de la forêt n'est pas toujours la plus productive. Soyons celle qui s'arrête pour aiguiser.`
    },
    quotes: q("rohnWork"),
    analogies: [
      { en: "The two woodcutters: the one who stops to sharpen the axe cuts more wood.", fr: "Les deux bûcherons : celui qui s'arrête pour aiguiser sa hache coupe plus de bois." },
      { en: "A blunt axe: skipping learning makes every task take longer.", fr: "La hache émoussée : renoncer à apprendre rallonge chaque tâche." }
    ],
    devices: ["story", "antithesis", "callback", "cta"],
    delivery: {
      en: ["Tell the woodcutter story as a story: slower pace, warmer voice.", "Deliver the punchline \"I sharpened my axe\" after a deliberate pause.", "Keep the final line light; a small smile helps."],
      fr: ["Racontez l'histoire des bûcherons comme un récit : rythme plus lent, voix plus chaleureuse.", "Livrez la chute « j'aiguisais ma hache » après une pause délibérée.", "Gardez la dernière phrase légère ; un petit sourire aide."]
    },
    cta: { en: "Block one hour a week in your calendar for learning, and protect it for the next month.", fr: "Réservez une heure par semaine dans votre agenda pour apprendre, et protégez-la le mois prochain." },
    reflect: { en: "Which blunt axe are you still using because you feel too busy to sharpen it?", fr: "Quelle hache émoussée utilisez-vous encore parce que vous vous sentez trop occupé pour l'aiguiser ?" }
  },
  {
    id: "s13", theme: "discipline",
    title: { en: "Win the First Hour", fr: "Gagner la première heure" },
    occasion: { en: "Encouraging healthy routines and focus", fr: "Encourager des routines saines et la concentration" },
    key: { en: "Start the day with a choice of your own, not a reaction to everyone else's.", fr: "Commencer la journée par un choix personnel, pas par une réaction aux priorités des autres." },
    text: {
      en: `Think about how most of our days begin. The phone lights up before our eyes are fully open. Emails, messages, alerts from three time zones. Before we have had a single thought of our own, we are already reacting to everyone else's priorities.

Robin Sharma's advice is simple: own your morning, elevate your life.

The first hour of the day is like the opening of a game of chess. It shapes everything that follows. Open with a strong move and you play the rest of the game on your terms. Open by reacting, and you spend the day defending.

I am not asking anyone to wake up at five. I am asking you to protect your first twenty minutes. Before you open email, do one thing that is yours. Move your body. Read ten pages. Write down the three things that matter today.

Try it for two weeks. Notice how the rest of the day feels when it starts with a choice instead of a reaction.

The emails will still be there at half past eight. They always are. Your best thinking may not be.

Win the first hour, and the day tends to follow.`,
      fr: `Pensez à la façon dont commencent la plupart de nos journées. Le téléphone s'allume avant même que nos yeux soient bien ouverts. Des courriels, des messages, des alertes venues de trois fuseaux horaires. Avant d'avoir eu une seule pensée à nous, nous réagissons déjà aux priorités de tous les autres.

Le conseil de Robin Sharma est simple : maîtrisez votre matin, élevez votre vie.

La première heure de la journée est comme l'ouverture d'une partie d'échecs. Elle façonne tout ce qui suit. Ouvrez par un coup fort, et vous jouez le reste de la partie à vos conditions. Ouvrez en réagissant, et vous passez la journée à vous défendre.

Je ne demande à personne de se lever à cinq heures. Je vous demande de protéger vos vingt premières minutes. Avant d'ouvrir vos courriels, faites une chose qui vous appartient. Bougez. Lisez dix pages. Notez les trois choses qui comptent aujourd'hui.

Essayez pendant deux semaines. Remarquez comment se déroule le reste de la journée quand elle commence par un choix plutôt que par une réaction.

Les courriels seront toujours là à huit heures et demie. Ils le sont toujours. Votre meilleure réflexion, peut-être pas.

Gagnez la première heure, et la journée suit généralement.`
    },
    quotes: q("sharma", "robbins"),
    analogies: [
      { en: "The opening of a chess game: a strong first move lets you play the rest on your terms.", fr: "L'ouverture d'une partie d'échecs : un premier coup fort permet de jouer le reste à vos conditions." }
    ],
    devices: ["question", "metaphor", "three", "antithesis", "cta"],
    delivery: {
      en: ["Describe the phone lighting up at a slightly faster, busier pace, then slow down for Sharma's line.", "Say \"Move your body. Read ten pages. Write down the three things\" as three distinct beats.", "Pause before \"Your best thinking may not be.\""],
      fr: ["Décrivez le téléphone qui s'allume sur un rythme un peu plus rapide, puis ralentissez pour la phrase de Sharma.", "Dites « Bougez. Lisez dix pages. Notez les trois choses » en trois temps distincts.", "Marquez une pause avant « Votre meilleure réflexion, peut-être pas. »"]
    },
    cta: { en: "For two weeks, do one personal practice in the first 20 minutes of your day before opening email.", fr: "Pendant deux semaines, consacrez les 20 premières minutes de la journée à une pratique personnelle avant d'ouvrir vos courriels." },
    reflect: { en: "What would you do with your first 20 minutes if they were truly yours?", fr: "Que feriez-vous de vos 20 premières minutes si elles vous appartenaient vraiment ?" }
  },
  {
    id: "s14", theme: "discipline",
    title: { en: "The Middle of the Marathon", fr: "Le milieu du marathon" },
    occasion: { en: "Halfway through a long programme, when energy dips", fr: "À mi-parcours d'un long programme, quand l'énergie baisse" },
    key: { en: "Enthusiasm starts the race; endurance in the quiet middle finishes it.", fr: "L'enthousiasme lance la course ; l'endurance dans le milieu silencieux la termine." },
    text: {
      en: `We are at the halfway point of this programme. Six months done, six to go. This is the part of the marathon nobody talks about.

At the start line, everyone is excited. Music, crowds, adrenaline. At the finish line, everyone is emotional. But in the middle, around kilometre twenty-five, it is quiet. Your legs hurt, the finish is too far to see, and the excitement has gone. That is where most races are won or lost.

Angela Duckworth spent years studying people who achieve hard, long-term goals. Her conclusion fits in six words: enthusiasm is common, endurance is rare.

Everyone in this cohort started with enthusiasm. What will set you apart now is the decision to keep going when it is no longer exciting. To do the reading when nobody checks. To practise the speech one more time. To ask for feedback even when you are tired of hearing it.

Marathon runners have a trick for the middle miles. They stop thinking about the finish and focus on the next water station. So let us do the same. Our next water station is the mid-programme review. Get there, refuel, and run on.

Endurance is rare. Let us be rare.`,
      fr: `Nous sommes à mi-parcours de ce programme. Six mois de faits, six à venir. C'est la partie du marathon dont personne ne parle.

Sur la ligne de départ, tout le monde est enthousiaste. La musique, la foule, l'adrénaline. Sur la ligne d'arrivée, tout le monde est ému. Mais au milieu, vers le vingt-cinquième kilomètre, c'est le silence. Les jambes font mal, l'arrivée est trop loin pour être vue, et l'excitation a disparu. C'est là que la plupart des courses se gagnent ou se perdent.

Angela Duckworth a passé des années à étudier les personnes qui atteignent des objectifs difficiles et de long terme. Sa conclusion tient en quelques mots : l'enthousiasme est courant, l'endurance est rare.

Tout le monde dans cette cohorte a commencé avec enthousiasme. Ce qui vous distinguera maintenant, c'est la décision de continuer quand ce n'est plus excitant. Faire la lecture quand personne ne vérifie. Répéter le discours une fois de plus. Demander un retour même quand vous êtes las d'en entendre.

Les marathoniens ont une astuce pour les kilomètres du milieu. Ils cessent de penser à l'arrivée et se concentrent sur le prochain ravitaillement. Faisons de même. Notre prochain ravitaillement est la revue de mi-parcours. Atteignez-la, ravitaillez-vous, et repartez.

L'endurance est rare. Soyons rares.`
    },
    quotes: q("duckworth", "mlkForward"),
    analogies: [
      { en: "The quiet middle of a marathon: where most races are won or lost.", fr: "Le milieu silencieux du marathon : là où la plupart des courses se gagnent ou se perdent." },
      { en: "The next water station: focus on the next milestone, not the distant finish.", fr: "Le prochain ravitaillement : se concentrer sur la prochaine étape, pas sur l'arrivée lointaine." }
    ],
    devices: ["metaphor", "antithesis", "anaphora", "callback", "cta"],
    delivery: {
      en: ["Contrast the noisy start and the quiet middle with your voice: louder, then softer.", "Deliver the three \"To...\" sentences with the same rhythm.", "End on \"Let us be rare\" with a confident smile."],
      fr: ["Opposez le départ bruyant et le milieu silencieux avec votre voix : plus fort, puis plus doux.", "Prononcez les trois phrases à l'infinitif sur le même rythme.", "Terminez sur « Soyons rares » avec un sourire assuré."]
    },
    cta: { en: "Name your next \"water station\" (a milestone within four weeks) and what you will do to reach it.", fr: "Nommez votre prochain « ravitaillement » (une étape d'ici quatre semaines) et ce que vous ferez pour l'atteindre." },
    reflect: { en: "What helps you keep going when a goal is no longer exciting?", fr: "Qu'est-ce qui vous aide à continuer quand un objectif n'est plus excitant ?" }
  },
  {
    id: "s15", theme: "discipline",
    title: { en: "A Garden, Not a Statue", fr: "Un jardin, pas une statue" },
    occasion: { en: "Annual reviews and development planning", fr: "Évaluations annuelles et planification du développement" },
    key: { en: "Measure not only what you delivered, but who you became while delivering it.", fr: "Mesurer non seulement ce que l'on a livré, mais aussi qui l'on est devenu en le livrant." },
    text: {
      en: `In our annual reviews, we usually ask: what did you achieve? It is a good question. But I want to add another: who did you become?

A statue and a garden can both be beautiful. But a statue is finished the day the sculptor puts down the chisel. A garden is never finished. It changes with every season, it needs tending, and it grows.

Carol Dweck writes that becoming is better than being. I think a career should be a garden, not a statue.

Some of you this year learned to chair a meeting in your second language. Some of you learned to say no to a request that would have overloaded the team. Some of you learned to present data to a minister without reading from your notes. None of that appears in a results framework. All of it matters.

So in your development plan, I would like two columns. On the left, what you will deliver. On the right, who you will become while delivering it. A better listener. Calmer under pressure. Braver in the room.

Statues gather dust. Gardens bear fruit.

Let us keep tending the garden.`,
      fr: `Dans nos évaluations annuelles, nous demandons généralement : qu'avez-vous accompli ? C'est une bonne question. Mais je voudrais en ajouter une autre : qui êtes-vous devenu ?

Une statue et un jardin peuvent être tous deux magnifiques. Mais une statue est achevée le jour où le sculpteur pose son ciseau. Un jardin n'est jamais achevé. Il change à chaque saison, il demande des soins, et il pousse.

Carol Dweck écrit que devenir vaut mieux qu'être. Je pense qu'une carrière devrait être un jardin, pas une statue.

Certains d'entre vous ont appris cette année à présider une réunion dans leur deuxième langue. Certains ont appris à dire non à une demande qui aurait surchargé l'équipe. Certains ont appris à présenter des données à un ministre sans lire leurs notes. Rien de cela n'apparaît dans un cadre de résultats. Tout cela compte.

Dans votre plan de développement, je voudrais donc deux colonnes. À gauche, ce que vous allez livrer. À droite, qui vous allez devenir en le livrant. Une meilleure écoute. Plus de calme sous pression. Plus de courage dans la salle.

Les statues prennent la poussière. Les jardins portent des fruits.

Continuons à cultiver le jardin.`
    },
    quotes: q("dweck", "goldsmith"),
    analogies: [
      { en: "A statue and a garden: one is finished, the other keeps growing with care.", fr: "La statue et le jardin : l'une est achevée, l'autre continue de pousser avec des soins." }
    ],
    devices: ["question", "metaphor", "anaphora", "antithesis", "cta"],
    delivery: {
      en: ["Pause after \"who did you become?\" and let people think.", "Name real examples from your team if you can; it makes the anaphora personal.", "Say \"Statues gather dust. Gardens bear fruit.\" as two separate, slow sentences."],
      fr: ["Marquez une pause après « qui êtes-vous devenu ? » et laissez réfléchir.", "Citez de vrais exemples de votre équipe si possible ; l'anaphore devient personnelle.", "Dites « Les statues prennent la poussière. Les jardins portent des fruits. » en deux phrases lentes et distinctes."]
    },
    cta: { en: "Add a second column to your development plan: who you will become while delivering your results.", fr: "Ajoutez une deuxième colonne à votre plan de développement : qui vous deviendrez en livrant vos résultats." },
    reflect: { en: "Who did you become this year that a results framework would not show?", fr: "Qui êtes-vous devenu cette année, qu'un cadre de résultats ne montrerait pas ?" }
  },
  {
    id: "s16", theme: "leadership",
    title: { en: "Be the Compass", fr: "Soyez la boussole" },
    occasion: { en: "Welcoming new staff or encouraging leadership without a title", fr: "Accueil de nouveaux collègues ou encouragement au leadership sans titre" },
    key: { en: "Leadership is influence earned through reliability, not a title.", fr: "Le leadership est une influence gagnée par la fiabilité, pas un titre." },
    text: {
      en: `Some of you are new, and you may be thinking: I am a programme analyst, not a leader. I want to challenge that.

John Maxwell defines leadership in five words: leadership is influence, nothing more, nothing less. Not title. Not grade. Influence.

Think of a compass. It has no power to move a ship. It does not steer, it does not row. But every decision on board is made by looking at it. A compass leads by being reliable.

That is the kind of leader any of us can be. The analyst whose numbers the whole team trusts. The assistant who knows how every process really works and helps others through it. The junior officer who asks the question in a meeting that everyone else was afraid to ask.

Influence is built like savings, in small deposits. You keep your promises. You share credit. You tell the truth when it is inconvenient. Over time, people start looking to you before they decide. That is leadership, whatever your contract says.

So do not wait for a title to lead. Start where you are, with the influence you have, and grow it every day.

Be the compass.`,
      fr: `Certains d'entre vous sont nouveaux, et vous pensez peut-être : je suis analyste de programme, pas leader. Je voudrais remettre cela en question.

John Maxwell définit le leadership en quelques mots : le leadership, c'est l'influence, ni plus, ni moins. Pas le titre. Pas le grade. L'influence.

Pensez à une boussole. Elle n'a pas le pouvoir de faire avancer un navire. Elle ne gouverne pas, elle ne rame pas. Mais chaque décision à bord se prend en la regardant. Une boussole guide parce qu'elle est fiable.

C'est le genre de leader que chacun de nous peut être. L'analyste dont toute l'équipe fait confiance aux chiffres. L'assistante qui connaît le fonctionnement réel de chaque procédure et aide les autres à s'y retrouver. Le jeune chargé de programme qui pose en réunion la question que tous les autres craignaient de poser.

L'influence se construit comme une épargne, par petits dépôts. Vous tenez vos promesses. Vous partagez le mérite. Vous dites la vérité quand elle dérange. Avec le temps, les gens se tournent vers vous avant de décider. C'est cela, le leadership, quel que soit votre contrat.

N'attendez donc pas un titre pour diriger. Commencez là où vous êtes, avec l'influence que vous avez, et faites-la grandir chaque jour.

Soyez la boussole.`
    },
    quotes: q("maxwell", "ziglar"),
    analogies: [
      { en: "The compass: it does not steer or row, yet every decision on board is made by looking at it.", fr: "La boussole : elle ne gouverne pas et ne rame pas, mais chaque décision à bord se prend en la regardant." },
      { en: "Savings in small deposits: influence grows with every kept promise and shared credit.", fr: "L'épargne par petits dépôts : l'influence grandit à chaque promesse tenue et à chaque mérite partagé." }
    ],
    devices: ["metaphor", "anaphora", "antithesis", "cta"],
    delivery: {
      en: ["Say \"Not title. Not grade. Influence.\" with a pause between each.", "Look at different people as you describe the analyst, the assistant and the officer.", "Let \"Be the compass\" stand alone after a pause."],
      fr: ["Dites « Pas le titre. Pas le grade. L'influence. » avec une pause entre chaque.", "Regardez différentes personnes en décrivant l'analyste, l'assistante et le chargé de programme.", "Laissez « Soyez la boussole » seule, après une pause."]
    },
    cta: { en: "Identify one way your reliability could help the team this month, and do it.", fr: "Identifiez une façon dont votre fiabilité pourrait aider l'équipe ce mois-ci, et faites-le." },
    reflect: { en: "In which situations do colleagues already look to you before they decide?", fr: "Dans quelles situations vos collègues se tournent-ils déjà vers vous avant de décider ?" }
  },
  {
    id: "s17", theme: "leadership",
    title: { en: "Under the Palaver Tree", fr: "Sous l'arbre à palabres" },
    occasion: { en: "Rebuilding trust after tension or conflict in a team", fr: "Rétablir la confiance après des tensions ou un conflit d'équipe" },
    key: { en: "People speak freely and take risks only where they feel safe; leaders create that shade.", fr: "On ne parle librement et on ne prend des risques que là où l'on se sent en sécurité ; le leader crée cet ombrage." },
    text: {
      en: `In many villages across our region, the most important meeting room has no walls. It is the shade of a great tree: the palaver tree. People gather there to talk, to settle disputes, to make decisions together. They speak freely because the shade protects them from the sun.

A team needs shade too.

When people feel safe with those around them, they stop spending energy defending themselves and start spending it on the mission. When they do not feel safe, they hide mistakes, they stay quiet in meetings, and problems grow in the dark.

I have heard that some of you do not feel comfortable raising concerns in our team meetings. That is mine to fix, and I want to start today.

Here is my commitment. If you bring me a problem early, you will get thanks, not blame. If you disagree with me, I want to hear it before the decision, not after. And if anyone in this team is treated with disrespect, I will act.

Here is what I ask of you: offer the same shade to each other. Listen first. Be clear, and be kind.

A great tree can stand for centuries. Trust, once planted, can last as long. Let us plant it.`,
      fr: `Dans de nombreux villages de notre région, la salle de réunion la plus importante n'a pas de murs. C'est l'ombre d'un grand arbre : l'arbre à palabres. On s'y retrouve pour parler, pour régler les différends, pour décider ensemble. On y parle librement parce que l'ombre protège du soleil.

Une équipe a aussi besoin d'ombre.

Quand les gens se sentent en sécurité avec ceux qui les entourent, ils cessent de dépenser leur énergie à se défendre et la consacrent à la mission. Quand ils ne se sentent pas en sécurité, ils cachent leurs erreurs, se taisent en réunion, et les problèmes grandissent dans l'ombre.

J'ai appris que certains d'entre vous ne se sentent pas à l'aise pour soulever des préoccupations lors de nos réunions d'équipe. C'est à moi d'y remédier, et je veux commencer aujourd'hui.

Voici mon engagement. Si vous m'apportez un problème tôt, vous recevrez des remerciements, pas des reproches. Si vous n'êtes pas d'accord avec moi, je veux l'entendre avant la décision, pas après. Et si quelqu'un dans cette équipe est traité avec manque de respect, j'agirai.

Voici ce que je vous demande : offrez-vous mutuellement le même ombrage. Écoutez d'abord. Soyez clairs, et soyez bienveillants.

Un grand arbre peut vivre des siècles. La confiance, une fois plantée, peut durer aussi longtemps. Plantons-la.`
    },
    quotes: q("brene", "covey"),
    analogies: [
      { en: "The palaver tree: a meeting place without walls where shade lets people speak freely.", fr: "L'arbre à palabres : un lieu de réunion sans murs où l'ombre permet de parler librement." },
      { en: "Problems growing in the dark: what is not said grows unseen.", fr: "Les problèmes qui grandissent dans l'ombre : ce qui n'est pas dit grandit sans être vu." }
    ],
    devices: ["story", "metaphor", "anaphora", "antithesis", "cta"],
    delivery: {
      en: ["Open softly and slowly; this is a speech of reassurance.", "Say \"That is mine to fix\" plainly and hold eye contact; ownership is the turning point.", "Deliver each \"If...\" commitment as a separate promise, with a pause between."],
      fr: ["Commencez doucement et lentement : c'est un discours qui rassure.", "Dites « C'est à moi d'y remédier » simplement, en soutenant le regard ; c'est le tournant du discours.", "Énoncez chaque engagement « Si… » comme une promesse distincte, avec une pause entre chacun."]
    },
    cta: { en: "Agree two team norms for raising concerns safely, and review them together in a month.", fr: "Convenez de deux règles d'équipe pour soulever des préoccupations en sécurité, et faites-en le bilan ensemble dans un mois." },
    reflect: { en: "What would make it easier for your colleagues to bring you bad news early?", fr: "Qu'est-ce qui faciliterait, pour vos collègues, le fait de vous annoncer tôt une mauvaise nouvelle ?" }
  },
  {
    id: "s18", theme: "leadership",
    title: { en: "Light Another Candle", fr: "Allumer une autre bougie" },
    occasion: { en: "Encouraging mentoring and knowledge-sharing in a team", fr: "Encourager le mentorat et le partage de connaissances" },
    key: { en: "Sharing knowledge costs you nothing and multiplies what the team can do.", fr: "Partager ses connaissances ne coûte rien et multiplie ce que l'équipe peut faire." },
    text: {
      en: `A candle loses nothing when it lights another candle. It is one of the few things in life where giving costs you nothing and doubles the result.

Martin Luther King Jr. said that life's most persistent and urgent question is: what are you doing for others? And Zig Ziglar built a career on a similar idea: help enough other people reach their goals, and you will reach your own.

In our work, this sounds obvious. We serve women and young people. But today I want to talk about service inside the team.

The colleague who stays fifteen minutes to explain the budget template. The senior officer who reads a junior colleague's draft and gives real feedback instead of "looks fine". The person who shares a contact, a report or a lesson learned, instead of keeping it as an advantage.

Knowledge kept to yourself is a candle in a drawer. It burns nothing and lights nothing.

So this week, light one candle. Teach one thing you know to one person who needs it. Introduce two people who should know each other. Give one piece of honest, useful feedback.

A room full of candles, each lit from another, is brighter than any single flame. Let us fill the room.`,
      fr: `Une bougie ne perd rien en allumant une autre bougie. C'est l'une des rares choses dans la vie où donner ne coûte rien et double le résultat.

Martin Luther King Jr. disait que la question la plus persistante et la plus urgente de la vie est : que faites-vous pour les autres ? Et Zig Ziglar a bâti sa carrière sur une idée semblable : aidez suffisamment d'autres personnes à atteindre leurs objectifs, et vous atteindrez les vôtres.

Dans notre travail, cela paraît évident. Nous servons les femmes et les jeunes. Mais aujourd'hui, je voudrais parler du service au sein de l'équipe.

Le collègue qui reste un quart d'heure de plus pour expliquer le modèle de budget. La responsable qui lit le projet d'un jeune collègue et donne un vrai retour au lieu de « ça me paraît bien ». La personne qui partage un contact, un rapport ou une leçon apprise, au lieu de les garder comme un avantage.

Un savoir gardé pour soi est une bougie dans un tiroir. Elle ne brûle rien et n'éclaire rien.

Alors cette semaine, allumez une bougie. Enseignez une chose que vous savez à une personne qui en a besoin. Présentez l'une à l'autre deux personnes qui devraient se connaître. Donnez un retour honnête et utile.

Une salle remplie de bougies, chacune allumée par une autre, est plus lumineuse qu'aucune flamme isolée. Remplissons la salle.`
    },
    quotes: q("mlkOthers", "tutu"),
    analogies: [
      { en: "A candle lighting another: it loses nothing and doubles the light.", fr: "Une bougie qui en allume une autre : elle ne perd rien et double la lumière." },
      { en: "A candle in a drawer: knowledge kept to yourself lights nothing.", fr: "Une bougie dans un tiroir : un savoir gardé pour soi n'éclaire rien." }
    ],
    devices: ["metaphor", "anaphora", "three", "callback", "cta"],
    delivery: {
      en: ["Begin gently; the candle image works best spoken quietly.", "Give the three examples of service at an even pace, with a small pause after each.", "End on \"Let us fill the room\" with warmth and a slight rise in volume."],
      fr: ["Commencez doucement ; l'image de la bougie fonctionne mieux à voix basse.", "Donnez les trois exemples de service à un rythme régulier, avec une courte pause après chacun.", "Terminez sur « Remplissons la salle » avec chaleur et un léger crescendo."]
    },
    cta: { en: "This week, teach one skill, make one introduction and give one piece of honest feedback.", fr: "Cette semaine, enseignez une compétence, faites une mise en relation et donnez un retour honnête." },
    reflect: { en: "What do you know that a colleague would benefit from learning?", fr: "Que savez-vous qu'un collègue gagnerait à apprendre ?" }
  },
  {
    id: "s19", theme: "leadership",
    title: { en: "Fix the Leaking Tap", fr: "Réparer le robinet qui fuit" },
    occasion: { en: "Building a culture of ownership and accountability", fr: "Bâtir une culture d'appropriation et de responsabilité" },
    key: { en: "Leadership means not walking past a shared problem.", fr: "Le leadership, c'est ne pas passer à côté d'un problème commun." },
    text: {
      en: `Every office has a leaking tap. Maybe not a real one. Maybe it is the shared drive nobody organises, the template everyone complains about, or the handover process that loses documents every time someone travels.

Everyone sees it. Everyone mentions it. Nobody fixes it, because everyone assumes it is someone else's job.

Leadership is often described as what you do when no one is watching. I would add: it is also what you do when no one is assigned.

Ownership does not mean doing everyone's work. It means that when you see a problem, you either fix it or make sure the person who can fix it knows, with a suggestion. You do not walk past.

Think of a village well. If every family draws water and nobody repairs the rope, one day the rope breaks and everyone goes thirsty. Shared resources need shared responsibility.

So here is my challenge. Each of you, name one leaking tap in our office: something small that annoys everyone. Then fix it, or bring a proposal to fix it, by the end of the month. We will share the results at our next team meeting.

Imagine an office where every small leak gets fixed. It runs well, and it is a good place to work.

Let us stop walking past.`,
      fr: `Chaque bureau a son robinet qui fuit. Pas forcément un vrai. C'est peut-être le dossier partagé que personne n'organise, le modèle dont tout le monde se plaint, ou la procédure de passation qui perd des documents à chaque mission.

Tout le monde le voit. Tout le monde en parle. Personne ne le répare, parce que chacun pense que c'est le travail de quelqu'un d'autre.

On décrit souvent le leadership comme ce que l'on fait quand personne ne regarde. J'ajouterais : c'est aussi ce que l'on fait quand personne n'est désigné.

S'approprier un problème ne signifie pas faire le travail de tout le monde. Cela signifie que, quand vous voyez un problème, soit vous le réglez, soit vous vous assurez que la personne capable de le régler est informée, avec une proposition. Vous ne passez pas à côté.

Pensez au puits d'un village. Si chaque famille puise de l'eau et que personne ne répare la corde, un jour la corde casse et tout le monde a soif. Les ressources communes demandent une responsabilité commune.

Voici donc mon défi. Que chacun de vous nomme un robinet qui fuit dans notre bureau : une petite chose qui agace tout le monde. Puis réparez-la, ou apportez une proposition pour la réparer, d'ici la fin du mois. Nous partagerons les résultats à la prochaine réunion d'équipe.

Imaginez un bureau où chaque petite fuite est réparée. Il fonctionne bien, et il fait bon y travailler.

Cessons de passer à côté.`
    },
    quotes: q("maxwell", "tutu"),
    analogies: [
      { en: "The leaking tap: a small, shared problem everyone sees and no one fixes.", fr: "Le robinet qui fuit : un petit problème commun que tout le monde voit et que personne ne répare." },
      { en: "The village well: if nobody repairs the rope, everyone goes thirsty.", fr: "Le puits du village : si personne ne répare la corde, tout le monde a soif." }
    ],
    devices: ["metaphor", "anaphora", "antithesis", "cta"],
    delivery: {
      en: ["Use a lightly humorous tone for the list of office \"leaks\"; people will recognise them.", "Say \"Everyone sees it. Everyone mentions it. Nobody fixes it.\" as three beats, with the last one slower.", "Make the challenge specific and confident: \"by the end of the month\"."],
      fr: ["Adoptez un ton légèrement humoristique pour la liste des « fuites » du bureau ; chacun les reconnaîtra.", "Dites « Tout le monde le voit. Tout le monde en parle. Personne ne le répare. » en trois temps, le dernier plus lent.", "Formulez le défi de façon précise et assurée : « d'ici la fin du mois »."]
    },
    cta: { en: "Name one small shared problem and fix it, or propose a fix, by the end of the month.", fr: "Nommez un petit problème commun et réglez-le, ou proposez une solution, d'ici la fin du mois." },
    reflect: { en: "Which problem have you been walking past because it isn't formally yours?", fr: "Devant quel problème passez-vous parce qu'il ne vous appartient pas officiellement ?" }
  },
  {
    id: "s20", theme: "leadership",
    title: { en: "Diagnose Before You Prescribe", fr: "Diagnostiquer avant de prescrire" },
    occasion: { en: "Preparing for a negotiation with government or partners", fr: "Préparer une négociation avec le gouvernement ou des partenaires" },
    key: { en: "Understanding a partner's real concerns first makes persuasion possible.", fr: "Comprendre d'abord les vraies préoccupations d'un partenaire rend la persuasion possible." },
    text: {
      en: `Imagine a doctor who walks into the room, does not examine you, does not ask a single question, and writes a prescription. You would leave immediately. Yet that is how many of us walk into meetings with partners. We arrive with our solution and spend the meeting defending it.

Stephen Covey's fifth habit is: seek first to understand, then to be understood. It sounds like good manners. It is actually strategy.

When a ministry hesitates about our proposal, there is always a reason. Maybe it is the budget. Maybe it is politics. Maybe they were let down by a previous partner who promised and did not deliver. If we do not understand the reason, our best arguments will miss.

So in tomorrow's meeting, let us change the ratio: more questions, fewer slides. What are your priorities this year? What worries you about this approach? What would success look like for you?

Then listen. Really listen. Take notes. Repeat back what you heard, so they know you heard it.

When people feel understood, they open up. And when they open up, solutions appear that neither side would have found alone.

Diagnose before you prescribe. Understand before you persuade.`,
      fr: `Imaginez un médecin qui entre dans la pièce, ne vous examine pas, ne vous pose aucune question, et rédige une ordonnance. Vous partiriez aussitôt. Pourtant, c'est ainsi que beaucoup d'entre nous entrent en réunion avec des partenaires. Nous arrivons avec notre solution et passons la réunion à la défendre.

La cinquième habitude de Stephen Covey est : cherchez d'abord à comprendre, ensuite à être compris. Cela ressemble à de la politesse. C'est en réalité de la stratégie.

Quand un ministère hésite face à notre proposition, il y a toujours une raison. Peut-être le budget. Peut-être la politique. Peut-être a-t-il été déçu par un précédent partenaire qui a promis sans tenir parole. Si nous ne comprenons pas la raison, nos meilleurs arguments manqueront leur cible.

Alors à la réunion de demain, changeons la proportion : plus de questions, moins de diapositives. Quelles sont vos priorités cette année ? Qu'est-ce qui vous inquiète dans cette approche ? À quoi ressemblerait la réussite pour vous ?

Puis écoutez. Écoutez vraiment. Prenez des notes. Reformulez ce que vous avez entendu, pour qu'ils sachent que vous l'avez entendu.

Quand les gens se sentent compris, ils s'ouvrent. Et quand ils s'ouvrent, des solutions apparaissent qu'aucune des deux parties n'aurait trouvées seule.

Diagnostiquez avant de prescrire. Comprenez avant de convaincre.`
    },
    quotes: q("covey", "brene"),
    analogies: [
      { en: "The doctor who prescribes without examining: arriving with a solution before understanding the problem.", fr: "Le médecin qui prescrit sans examiner : arriver avec une solution avant de comprendre le problème." }
    ],
    devices: ["story", "question", "three", "antithesis", "cta"],
    delivery: {
      en: ["Make the doctor scenario vivid; slow down on \"writes a prescription\".", "Ask the three partner questions as if you were really asking them, with pauses.", "End with the two parallel commands, each with equal weight."],
      fr: ["Rendez la scène du médecin vivante ; ralentissez sur « rédige une ordonnance ».", "Posez les trois questions au partenaire comme si vous les posiez réellement, avec des pauses.", "Terminez par les deux injonctions parallèles, avec le même poids."]
    },
    cta: { en: "Prepare five open questions for your next partner meeting, and spend the first half of it listening.", fr: "Préparez cinq questions ouvertes pour votre prochaine réunion avec un partenaire, et consacrez-en la première moitié à écouter." },
    reflect: { en: "What do you not yet understand about the partner you find most difficult?", fr: "Que ne comprenez-vous pas encore du partenaire que vous trouvez le plus difficile ?" }
  },
  {
    id: "s21", theme: "voice",
    title: { en: "Take a Seat at the Table", fr: "Prendre place à la table" },
    occasion: { en: "A women's leadership event or encouraging junior colleagues to speak up", fr: "Événement sur le leadership féminin ou encouragement des jeunes collègues à prendre la parole" },
    key: { en: "Take your seat, speak early, and offer seats to others.", fr: "Prenez votre place, parlez tôt, et offrez une place aux autres." },
    text: {
      en: `Look around a typical high-level meeting in our region. Who sits at the main table? Who sits along the wall, taking notes?

Too often, the women in the room are along the wall. Sometimes because nobody offered them a seat. Sometimes, if we are honest, because they did not take one.

Sheryl Sandberg has a simple piece of advice: sit at the table. And another: don't leave before you leave. Do not start stepping back from opportunities years before you actually need to.

I want to add a third, for everyone in this room, men included: pull up a chair for someone else. If you chair a meeting, invite the junior colleague who prepared the analysis to present it. If you see a woman interrupted, say: I would like to hear the end of her point.

UNFPA exists to defend women's choices and voices. It would be strange to defend them in the field and not in our own meeting rooms.

An empty chair at the table is an invitation, not a reservation for someone more senior.

So at your next meeting, take the seat. Speak in the first ten minutes. And if you already have a seat, offer one.

The table is bigger than we think.`,
      fr: `Regardez une réunion de haut niveau typique dans notre région. Qui est assis à la table principale ? Qui est assis le long du mur, à prendre des notes ?

Trop souvent, les femmes présentes sont le long du mur. Parfois parce que personne ne leur a proposé de place. Parfois, soyons honnêtes, parce qu'elles n'en ont pas pris.

Sheryl Sandberg donne un conseil simple : asseyez-vous à la table. Et un autre : ne partez pas avant de partir. Ne commencez pas à renoncer aux occasions des années avant d'en avoir réellement besoin.

Je voudrais en ajouter un troisième, pour tout le monde dans cette salle, hommes compris : avancez une chaise pour quelqu'un d'autre. Si vous présidez une réunion, invitez la jeune collègue qui a préparé l'analyse à la présenter. Si vous voyez une femme interrompue, dites : j'aimerais entendre la fin de son propos.

L'UNFPA existe pour défendre les choix et la voix des femmes. Il serait étrange de les défendre sur le terrain et pas dans nos propres salles de réunion.

Une chaise vide à la table est une invitation, pas une réservation pour quelqu'un de plus haut placé.

Alors à votre prochaine réunion, prenez la place. Parlez dans les dix premières minutes. Et si vous avez déjà une place, offrez-en une.

La table est plus grande que nous le croyons.`
    },
    quotes: q("sandberg", "malala"),
    analogies: [
      { en: "The table and the wall: where you sit shapes whether you are heard.", fr: "La table et le mur : l'endroit où l'on s'assoit détermine si l'on est entendu." },
      { en: "An empty chair as an invitation, not a reservation for someone more senior.", fr: "La chaise vide comme une invitation, pas une réservation pour quelqu'un de plus haut placé." }
    ],
    devices: ["question", "three", "antithesis", "cta", "callback"],
    delivery: {
      en: ["Ask the two opening questions slowly and let people picture the room.", "Say \"if we are honest\" gently; it should invite reflection, not blame.", "Deliver \"I would like to hear the end of her point\" as you would actually say it in a meeting."],
      fr: ["Posez lentement les deux questions d'ouverture et laissez chacun visualiser la salle.", "Dites « soyons honnêtes » avec douceur : c'est une invitation à réfléchir, pas un reproche.", "Prononcez « j'aimerais entendre la fin de son propos » comme vous le diriez réellement en réunion."]
    },
    cta: { en: "At your next meeting, sit at the main table and contribute in the first ten minutes; if you chair, give a junior colleague the floor.", fr: "À votre prochaine réunion, asseyez-vous à la table principale et intervenez dans les dix premières minutes ; si vous présidez, donnez la parole à un jeune collègue." },
    reflect: { en: "Where do you tend to sit, literally and figuratively, in high-level meetings?", fr: "Où avez-vous tendance à vous asseoir, au propre comme au figuré, dans les réunions de haut niveau ?" }
  },
  {
    id: "s22", theme: "voice",
    title: { en: "Your Voice Is a Talking Drum", fr: "Votre voix est un tambour parlant" },
    occasion: { en: "Opening a vocal training or public speaking session", fr: "Ouverture d'une séance d'entraînement vocal ou de prise de parole" },
    key: { en: "Meaning lives in pace, pitch, volume and silence, not only in words.", fr: "Le sens réside dans le débit, la hauteur, le volume et le silence, pas seulement dans les mots." },
    text: {
      en: `In parts of West Africa, there is an instrument called the talking drum. A skilled drummer changes its pitch by squeezing the cords along its sides, so the drum rises and falls like a human voice. In tonal languages, it can carry whole messages from one village to the next.

The talking drum teaches us something important: meaning lives not only in words, but in pitch, rhythm and silence.

Your voice is your talking drum. The same sentence, said fast and flat, sounds nervous. Said slowly, with a pause before the key word, it sounds like a decision.

Most of us were never taught to play our voice. We learned to write reports, not to speak them. So today, we practise.

Pace: around one hundred and fifty words a minute, slower for the parts that matter most. Volume: enough for the back of the room. Pitch: let it fall at the end of a statement, so it sounds certain. And silence: a pause is not empty. It is where the listener catches up.

Brené Brown reminds us that clear is kind. A clear voice is a kindness to everyone who is listening.

So let us tune our drums. Breathe in. And let us begin.`,
      fr: `Dans certaines régions d'Afrique de l'Ouest existe un instrument appelé le tambour parlant. Un joueur habile en change la hauteur en serrant les cordes sur ses côtés, si bien que le tambour monte et descend comme une voix humaine. Dans les langues à tons, il peut transmettre des messages entiers d'un village à l'autre.

Le tambour parlant nous enseigne une chose importante : le sens ne réside pas seulement dans les mots, mais dans la hauteur, le rythme et le silence.

Votre voix est votre tambour parlant. La même phrase, dite vite et sans relief, paraît nerveuse. Dite lentement, avec une pause avant le mot clé, elle sonne comme une décision.

La plupart d'entre nous n'ont jamais appris à jouer de leur voix. Nous avons appris à écrire des rapports, pas à les dire. Alors aujourd'hui, nous nous entraînons.

Le débit : environ cent cinquante mots par minute, plus lent pour ce qui compte le plus. Le volume : assez pour le fond de la salle. La hauteur : laissez-la descendre à la fin d'une affirmation, pour qu'elle sonne sûre. Et le silence : une pause n'est pas un vide. C'est là que l'auditeur vous rattrape.

Brené Brown nous rappelle qu'être clair, c'est être bienveillant. Une voix claire est une bienveillance envers tous ceux qui écoutent.

Accordons donc nos tambours. Inspirez. Et commençons.`
    },
    quotes: q("brene"),
    analogies: [
      { en: "The West African talking drum: pitch and rhythm carry meaning, just as your voice does.", fr: "Le tambour parlant d'Afrique de l'Ouest : la hauteur et le rythme portent le sens, comme votre voix." },
      { en: "A pause is where the listener catches up: silence is not empty.", fr: "La pause est le moment où l'auditeur vous rattrape : le silence n'est pas un vide." }
    ],
    devices: ["story", "antithesis", "metaphor", "cta"],
    delivery: {
      en: ["Demonstrate: say \"it sounds like a decision\" first fast and flat, then slow with a pause.", "Pause deliberately after \"a pause is not empty\" to practise what you preach.", "Take an audible breath on \"Breathe in\" and invite the room to do the same."],
      fr: ["Faites la démonstration : dites « elle sonne comme une décision » d'abord vite et à plat, puis lentement avec une pause.", "Marquez une vraie pause après « une pause n'est pas un vide » pour appliquer ce que vous dites.", "Inspirez de façon audible sur « Inspirez » et invitez la salle à faire de même."]
    },
    cta: { en: "Record one paragraph twice, flat and then with deliberate pace, pitch and pauses, and compare.", fr: "Enregistrez un paragraphe deux fois, d'abord à plat puis en variant délibérément le débit, la hauteur et les pauses, et comparez." },
    reflect: { en: "Which part of your voice (pace, volume, pitch or pauses) most needs attention?", fr: "Quel aspect de votre voix (débit, volume, hauteur ou pauses) demande le plus d'attention ?" }
  },
  {
    id: "s23", theme: "voice",
    title: { en: "Break the Shell", fr: "Briser la coque" },
    occasion: { en: "A leader modelling honesty about mistakes", fr: "Un leader qui montre l'exemple en reconnaissant ses erreurs" },
    key: { en: "Teams trust leaders who are honest about being wrong; vulnerability makes growth possible.", fr: "Les équipes font confiance aux leaders qui reconnaissent leurs torts ; la vulnérabilité rend la croissance possible." },
    text: {
      en: `I want to tell you about a mistake I made last year. I presented figures to a partner that turned out to be wrong. I had not checked the source myself. When the error came out, my first instinct was to hide it: fix it quietly and hope nobody noticed.

I did not. I called the partner, explained what had happened and what we had changed in our checks. To my surprise, the relationship became stronger, not weaker.

Brené Brown spent two decades studying courage. She found that vulnerability, showing up when you cannot control the outcome, is the birthplace of innovation, creativity and change. It is not weakness. It is the price of every brave thing we do.

Think of a seed. To grow, it has to break its own shell. It cannot stay protected and become a tree at the same time.

As leaders, we often think we must look certain at all times. But teams do not trust leaders who are never wrong. They trust leaders who are honest about being wrong.

So here is my invitation. At our next team meeting, each of us will share one thing we got wrong this quarter and what we learned from it. I will go first.

Break the shell. That is where growth begins.`,
      fr: `Je voudrais vous parler d'une erreur que j'ai commise l'an dernier. J'ai présenté à un partenaire des chiffres qui se sont révélés faux. Je n'avais pas vérifié la source moi-même. Quand l'erreur est apparue, mon premier réflexe a été de la cacher : la corriger discrètement en espérant que personne ne le remarque.

Je ne l'ai pas fait. J'ai appelé le partenaire, je lui ai expliqué ce qui s'était passé et ce que nous avions changé dans nos vérifications. À ma surprise, la relation s'en est trouvée renforcée, pas affaiblie.

Brené Brown a consacré deux décennies à étudier le courage. Elle a montré que la vulnérabilité, s'engager quand on ne maîtrise pas l'issue, est le berceau de l'innovation, de la créativité et du changement. Ce n'est pas une faiblesse. C'est le prix de tout acte courageux.

Pensez à une graine. Pour pousser, elle doit briser sa propre coque. Elle ne peut pas rester protégée et devenir un arbre en même temps.

En tant que leaders, nous pensons souvent devoir paraître sûrs de nous en permanence. Mais les équipes ne font pas confiance aux leaders qui n'ont jamais tort. Elles font confiance à ceux qui reconnaissent honnêtement leurs torts.

Voici donc mon invitation. À notre prochaine réunion d'équipe, chacun de nous partagera une chose qu'il a mal faite ce trimestre et ce qu'il en a appris. Je commencerai.

Brisez la coque. C'est là que commence la croissance.`
    },
    quotes: q("breneVuln", "eleanor"),
    analogies: [
      { en: "A seed breaking its shell: it cannot stay protected and become a tree at the same time.", fr: "La graine qui brise sa coque : elle ne peut pas rester protégée et devenir un arbre en même temps." }
    ],
    devices: ["story", "antithesis", "metaphor", "cta"],
    delivery: {
      en: ["Replace the opening story with a true mistake of your own; the speech only works if it is real.", "Tell the story plainly, without self-deprecating jokes, which undercut sincerity.", "Say \"I will go first\" with calm confidence."],
      fr: ["Remplacez l'anecdote d'ouverture par une véritable erreur de votre part : le discours ne fonctionne que s'il est authentique.", "Racontez l'histoire simplement, sans autodérision, qui nuirait à la sincérité.", "Dites « Je commencerai » avec une assurance tranquille."]
    },
    cta: { en: "At the next team meeting, each person shares one mistake from this quarter and the lesson learned, starting with the leader.", fr: "À la prochaine réunion, chacun partage une erreur du trimestre et la leçon apprise, en commençant par le responsable." },
    reflect: { en: "What mistake are you still hiding that, if shared, might build trust?", fr: "Quelle erreur cachez-vous encore qui, partagée, pourrait renforcer la confiance ?" }
  },
  {
    id: "s24", theme: "voice",
    title: { en: "Stone by Stone", fr: "Pierre après pierre" },
    occasion: { en: "Before a first big representation role: a forum, panel or ministerial meeting", fr: "Avant une première grande mission de représentation : forum, panel ou réunion ministérielle" },
    key: { en: "Nobody feels ready; preparation places the stepping stones that get you across.", fr: "Personne ne se sent prêt ; la préparation pose les pierres qui permettent de traverser." },
    text: {
      en: `Next month, some of you will represent this office in rooms you have never been in before. A regional forum. A meeting with a minister. A panel in front of donors. And I suspect a small voice inside you is asking: who am I to be there?

Eleanor Roosevelt, who chaired the committee that drafted the Universal Declaration of Human Rights, wrote: you must do the thing you think you cannot do.

She did not say you must feel ready. Nobody ever feels ready.

Think of crossing a river on stepping stones. From the bank, the far side looks impossible. But you are not asked to jump across. You are asked to reach the next stone, then the next. Preparation is how we place the stones.

So let us place them. Know your three key messages by heart. Prepare answers to the five hardest questions you could be asked. Rehearse out loud, ideally in front of a colleague who will be honest with you, or with the AI Coach.

Then walk into the room, stand tall, breathe, and speak.

Fear is not a stop sign. Usually, it is a sign that you are about to grow.

You can do the thing you think you cannot do. Stone by stone.`,
      fr: `Le mois prochain, certains d'entre vous représenteront ce bureau dans des salles où ils ne sont jamais entrés. Un forum régional. Une réunion avec un ministre. Un panel devant des bailleurs. Et je soupçonne qu'une petite voix en vous demande : qui suis-je pour être là ?

Eleanor Roosevelt, qui présida le comité chargé de rédiger la Déclaration universelle des droits de l'homme, écrivait : vous devez faire ce que vous pensez ne pas pouvoir faire.

Elle n'a pas dit qu'il fallait se sentir prêt. Personne ne se sent jamais prêt.

Pensez à la traversée d'une rivière sur des pierres de gué. Depuis la rive, l'autre côté semble impossible. Mais on ne vous demande pas de sauter d'un bond. On vous demande d'atteindre la prochaine pierre, puis la suivante. La préparation, c'est la façon de poser les pierres.

Posons-les donc. Connaissez vos trois messages clés par cœur. Préparez des réponses aux cinq questions les plus difficiles qu'on pourrait vous poser. Répétez à voix haute, idéalement devant un collègue qui sera honnête avec vous, ou avec le Coach IA.

Puis entrez dans la salle, tenez-vous droit, respirez, et parlez.

La peur n'est pas un panneau stop. Le plus souvent, c'est le signe que vous êtes sur le point de grandir.

Vous pouvez faire ce que vous pensez ne pas pouvoir faire. Pierre après pierre.`
    },
    quotes: q("eleanor", "lesbrown"),
    analogies: [
      { en: "Stepping stones across a river: you only need to reach the next stone, and preparation places them.", fr: "Les pierres de gué sur une rivière : il suffit d'atteindre la prochaine pierre, et la préparation les pose." },
      { en: "Fear as a signpost, not a stop sign: it usually signals growth.", fr: "La peur comme un panneau indicateur, pas un stop : elle signale généralement une croissance." }
    ],
    devices: ["question", "metaphor", "three", "callback", "cta"],
    delivery: {
      en: ["Ask \"who am I to be there?\" quietly, as the inner voice would.", "Give the three preparation steps as clear instructions, one breath each.", "End with \"Stone by stone\" softly and slowly."],
      fr: ["Posez « qui suis-je pour être là ? » doucement, comme le ferait la petite voix intérieure.", "Donnez les trois étapes de préparation comme des consignes claires, une respiration chacune.", "Terminez par « Pierre après pierre » doucement et lentement."]
    },
    cta: { en: "Write your three key messages and the five hardest questions you might face, then rehearse your answers out loud.", fr: "Rédigez vos trois messages clés et les cinq questions les plus difficiles qui pourraient vous être posées, puis répétez vos réponses à voix haute." },
    reflect: { en: "What is the next \"stone\" you need to place before your next big moment?", fr: "Quelle est la prochaine « pierre » à poser avant votre prochain grand moment ?" }
  },
  {
    id: "s25", theme: "voice",
    title: { en: "Let the Lion Learn to Write", fr: "Que le lion apprenne à écrire" },
    occasion: { en: "Communications, advocacy or storytelling training", fr: "Formation en communication, plaidoyer ou art du récit" },
    key: { en: "Tell the human stories only we know, then use data to show they are not the exception.", fr: "Racontez les histoires humaines que nous seuls connaissons, puis montrez par les données qu'elles ne sont pas l'exception." },
    text: {
      en: `There is an African proverb that Chinua Achebe made famous: until the lion learns to write, tales of the hunt will glorify the hunter.

For a long time, many of the stories told about our region were written by others. Stories of crisis, of need, of dependence. Those stories are not false, but they are incomplete. They leave out the midwife who walked two hours to reach a birth. The young woman who stood up in her community to end child marriage. The statistician who built a census system with very few resources.

We know those stories. If we do not tell them, nobody will.

Think of the griots of West Africa, the keepers of memory who carry a community's history in words and music. A good griot does not simply list facts. They make you see, feel and remember.

That is the standard for our communications. Every report, every speech, every briefing should have at least one human story at its heart: one person, one moment, one change. Then the data, to show the story is not an exception.

Facts inform. Stories move people to act.

So find your story this week. Write it in five sentences. Practise telling it in one minute.

Let the lion learn to write.`,
      fr: `Il existe un proverbe africain que Chinua Achebe a rendu célèbre : tant que le lion n'aura pas appris à écrire, les récits de chasse glorifieront le chasseur.

Pendant longtemps, beaucoup des histoires racontées sur notre région ont été écrites par d'autres. Des histoires de crise, de besoin, de dépendance. Ces histoires ne sont pas fausses, mais elles sont incomplètes. Elles oublient la sage-femme qui a marché deux heures pour assister un accouchement. La jeune femme qui s'est levée dans sa communauté pour mettre fin au mariage d'enfants. Le statisticien qui a bâti un système de recensement avec très peu de moyens.

Nous connaissons ces histoires. Si nous ne les racontons pas, personne ne le fera.

Pensez aux griots d'Afrique de l'Ouest, gardiens de la mémoire qui portent l'histoire d'une communauté en paroles et en musique. Un bon griot ne se contente pas d'énumérer des faits. Il vous fait voir, ressentir et retenir.

C'est la norme pour notre communication. Chaque rapport, chaque discours, chaque note d'information devrait avoir au moins une histoire humaine en son cœur : une personne, un moment, un changement. Puis les données, pour montrer que l'histoire n'est pas une exception.

Les faits informent. Les histoires poussent à agir.

Trouvez donc votre histoire cette semaine. Écrivez-la en cinq phrases. Entraînez-vous à la raconter en une minute.

Que le lion apprenne à écrire.`
    },
    quotes: q("lion", "sinekWhy"),
    analogies: [
      { en: "The lion and the hunter: whoever tells the story shapes how it is remembered.", fr: "Le lion et le chasseur : celui qui raconte l'histoire façonne la façon dont on s'en souvient." },
      { en: "The griot: a keeper of memory who makes people see, feel and remember, not just know.", fr: "Le griot : gardien de la mémoire qui fait voir, ressentir et retenir, pas seulement savoir." }
    ],
    devices: ["story", "anaphora", "three", "antithesis", "callback", "cta"],
    delivery: {
      en: ["Open with the proverb, then pause for a full beat before explaining it.", "Give each example of an untold story its own sentence and a small pause.", "Return to the proverb in the last line, slower and quieter than the first time."],
      fr: ["Ouvrez sur le proverbe, puis marquez un temps complet avant de l'expliquer.", "Donnez à chaque exemple d'histoire oubliée sa propre phrase et une petite pause.", "Revenez au proverbe dans la dernière phrase, plus lentement et plus doucement que la première fois."]
    },
    cta: { en: "Write one human story from your work in five sentences and practise telling it in one minute.", fr: "Écrivez une histoire humaine tirée de votre travail en cinq phrases et entraînez-vous à la raconter en une minute." },
    reflect: { en: "Whose story from your work deserves to be told, and who is best placed to tell it?", fr: "Quelle histoire de votre travail mérite d'être racontée, et qui est le mieux placé pour la raconter ?" }
  },
  {
    id: "s26", theme: "together",
    title: { en: "Fly in Formation", fr: "Voler en formation" },
    occasion: { en: "Launching a joint work plan across units or agencies", fr: "Lancement d'un plan de travail conjoint entre unités ou agences" },
    key: { en: "Shared goals, shared data and shared leadership take us further than any unit alone.", fr: "Des objectifs, des données et un leadership partagés nous mènent plus loin qu'aucune unité seule." },
    text: {
      en: `There is a proverb many of us grew up with: if you want to go fast, go alone; if you want to go far, go together.

Our units have been going fast. Each with its own plan, its own deadlines, its own reports. And we have been reaching the same communities from different directions, sometimes with different messages.

Watch geese when they migrate. They fly in a V formation. Each bird flying behind another gets a lift from the air the bird in front pushes down. When the bird at the front tires, it drops back and another takes its place. Together, the flock flies much further than any bird could alone.

That is what a joint work plan should be. Not a document that staples our plans together, but a formation. Shared goals. Shared data. Turns at the front.

It will be slower at first. Joint planning always is. There will be more meetings and more compromise. But the destination we are aiming for, a region where every young person's potential is fulfilled, is too far for any one unit to reach alone.

So today, let us agree on three shared results, one shared monitoring framework, and a rotation for who leads what.

Fast is good. Far is better. Let us fly in formation.`,
      fr: `Il existe un proverbe que beaucoup d'entre nous ont entendu enfants : si tu veux aller vite, marche seul ; si tu veux aller loin, marchons ensemble.

Nos unités ont avancé vite. Chacune avec son plan, ses échéances, ses rapports. Et nous avons atteint les mêmes communautés par des chemins différents, parfois avec des messages différents.

Observez les oies quand elles migrent. Elles volent en V. Chaque oiseau placé derrière un autre profite de l'air que repousse celui qui le précède. Quand l'oiseau de tête se fatigue, il recule et un autre prend sa place. Ensemble, le groupe vole bien plus loin qu'aucun oiseau seul.

C'est ce que devrait être un plan de travail conjoint. Pas un document qui agrafe nos plans ensemble, mais une formation. Des objectifs partagés. Des données partagées. Des relais en tête.

Ce sera plus lent au début. La planification conjointe l'est toujours. Il y aura plus de réunions et plus de compromis. Mais la destination que nous visons, une région où le potentiel de chaque jeune est pleinement réalisé, est trop lointaine pour qu'une seule unité l'atteigne.

Alors aujourd'hui, convenons de trois résultats communs, d'un cadre de suivi commun, et d'un roulement pour savoir qui dirige quoi.

Aller vite, c'est bien. Aller loin, c'est mieux. Volons en formation.`
    },
    quotes: q("far", "unfpa"),
    analogies: [
      { en: "Geese in V formation: each bird gets a lift from the one ahead, and leaders take turns at the front.", fr: "Les oies en V : chaque oiseau profite de celui qui le précède, et la tête se relaie." },
      { en: "Stapling versus formation: a joint plan is not plans stapled together, but a shared way of flying.", fr: "Agrafer ou voler ensemble : un plan conjoint n'est pas des plans agrafés, mais une façon commune de voler." }
    ],
    devices: ["story", "metaphor", "three", "antithesis", "callback", "cta"],
    delivery: {
      en: ["Say the proverb slowly; many listeners will know it and may say it with you.", "Describe the geese with your hands; the V shape is easy to show.", "Make the closing three short sentences rise in energy."],
      fr: ["Dites le proverbe lentement ; beaucoup le connaîtront et le diront peut-être avec vous.", "Décrivez les oies avec les mains ; la forme en V est facile à montrer.", "Faites monter l'énergie sur les trois courtes phrases finales."]
    },
    cta: { en: "Agree three shared results, one shared monitoring framework, and a rotation of who leads what.", fr: "Convenez de trois résultats communs, d'un cadre de suivi commun, et d'un roulement des responsabilités." },
    reflect: { en: "Where is your unit going fast alone when it should be going far together?", fr: "Sur quels sujets votre unité avance-t-elle vite seule alors qu'elle devrait aller loin avec d'autres ?" }
  },
  {
    id: "s27", theme: "together",
    title: { en: "Build From Both Banks", fr: "Construire depuis les deux rives" },
    occasion: { en: "Launching a partnership with government, donors or civil society", fr: "Lancement d'un partenariat avec le gouvernement, des bailleurs ou la société civile" },
    key: { en: "Partners start from different places; success depends on building to the same plan.", fr: "Les partenaires partent de points différents ; la réussite dépend d'un plan commun." },
    text: {
      en: `When engineers build a long bridge, they often start from both banks at once. The two halves reach out over the water, and the most delicate moment comes when they meet in the middle. If they were built to different plans, they miss.

Partnership is the same.

Government, donors, civil society and the United Nations each start from our own bank. Each of us has our own mandate, our own pressures and our own way of measuring success. The question is not whether we start from different places. We always do. The question is whether we are building to the same plan.

Stephen Covey called it thinking win-win: looking for agreements where every party gains. Not a deal where we get our indicators and the ministry gets a workshop, but a plan where the ministry's priorities and our mandate meet in the middle.

So today, before we sign anything, let us do three things. Each partner says what success means for them, in one sentence. We find the overlap and write it down. And we agree how we will check, every quarter, that the two halves of the bridge are still lined up.

Then we build, from both banks, towards the middle.

A bridge built together carries everyone across.`,
      fr: `Quand des ingénieurs construisent un long pont, ils commencent souvent depuis les deux rives à la fois. Les deux moitiés s'avancent au-dessus de l'eau, et le moment le plus délicat survient quand elles se rejoignent au milieu. Si elles ont été construites selon des plans différents, elles se manquent.

Le partenariat, c'est pareil.

Le gouvernement, les bailleurs, la société civile et les Nations Unies partent chacun de leur rive. Chacun a son mandat, ses contraintes et sa façon de mesurer la réussite. La question n'est pas de savoir si nous partons de points différents. C'est toujours le cas. La question est de savoir si nous construisons selon le même plan.

Stephen Covey appelait cela penser gagnant-gagnant : chercher des accords où chaque partie gagne. Pas un marché où nous obtenons nos indicateurs et le ministère un atelier, mais un plan où les priorités du ministère et notre mandat se rejoignent au milieu.

Alors aujourd'hui, avant de signer quoi que ce soit, faisons trois choses. Chaque partenaire dit ce que signifie la réussite pour lui, en une phrase. Nous trouvons le point commun et nous l'écrivons. Et nous convenons de la façon de vérifier, chaque trimestre, que les deux moitiés du pont restent alignées.

Puis nous construisons, depuis les deux rives, vers le milieu.

Un pont construit ensemble fait traverser tout le monde.`
    },
    quotes: q("covey", "hammarskjold"),
    analogies: [
      { en: "A bridge built from both banks: the halves must follow the same plan to meet in the middle.", fr: "Le pont construit depuis les deux rives : les moitiés doivent suivre le même plan pour se rejoindre au milieu." }
    ],
    devices: ["metaphor", "antithesis", "three", "callback", "cta"],
    delivery: {
      en: ["Use your hands to show the two halves of the bridge reaching towards each other.", "Stress \"the same plan\" each time you say it.", "Speak the final line slowly, looking at each partner in turn."],
      fr: ["Montrez avec les mains les deux moitiés du pont qui avancent l'une vers l'autre.", "Appuyez sur « le même plan » à chaque fois.", "Prononcez la dernière phrase lentement, en regardant chaque partenaire tour à tour."]
    },
    cta: { en: "Each partner states success in one sentence; write the overlap; set a quarterly alignment check.", fr: "Chaque partenaire énonce sa réussite en une phrase ; écrivez le point commun ; fixez une vérification trimestrielle d'alignement." },
    reflect: { en: "What does success look like for your most important partner, in their words?", fr: "À quoi ressemble la réussite pour votre partenaire le plus important, dans ses propres mots ?" }
  },
  {
    id: "s28", theme: "together",
    title: { en: "Be the Hummingbird", fr: "Soyez le colibri" },
    occasion: { en: "When a problem feels too big to make a difference", fr: "Quand un problème semble trop grand pour faire une différence" },
    key: { en: "Do your part, however small; it adds up and inspires others to act.", fr: "Faites votre part, même petite ; elle s'additionne et pousse les autres à agir." },
    text: {
      en: `Wangari Maathai, the Kenyan Nobel Peace Prize laureate, loved to tell a story about a forest fire.

A great fire is burning. All the animals run out of the forest and stand at its edge, watching, feeling helpless. All except a tiny hummingbird. It flies to the stream, picks up a drop of water in its beak, flies back and drops it on the fire. Again, and again, and again.

The elephant, with its huge trunk, laughs at it: what do you think you can do? You are too small. And the hummingbird replies: I am doing the best I can.

Some of the problems we work on feel like that fire. Gender-based violence. Maternal deaths. Child marriage. They are bigger than any of us, bigger than any one programme. It is easy to stand at the edge of the forest and say: it is too big.

Desmond Tutu put it this way: do your little bit of good where you are; it is those little bits of good put together that overwhelm the world.

So be the hummingbird. One referral made. One policy brief improved. One young person mentored. One survey question that finally counts what was invisible.

And here is the secret of the story: when others see the hummingbird, some of them start carrying water too.

Do the best you can. Others will follow.`,
      fr: `Wangari Maathai, lauréate kényane du prix Nobel de la paix, aimait raconter l'histoire d'un incendie de forêt.

Un immense incendie fait rage. Tous les animaux fuient la forêt et se tiennent à sa lisière, à regarder, impuissants. Tous sauf un minuscule colibri. Il vole jusqu'au ruisseau, prend une goutte d'eau dans son bec, revient et la jette sur le feu. Encore, et encore, et encore.

L'éléphant, avec sa trompe immense, se moque de lui : que crois-tu pouvoir faire ? Tu es trop petit. Et le colibri répond : je fais de mon mieux.

Certains des problèmes sur lesquels nous travaillons ressemblent à cet incendie. Les violences basées sur le genre. Les décès maternels. Le mariage d'enfants. Ils nous dépassent tous, ils dépassent n'importe quel programme. Il est facile de rester à la lisière de la forêt et de dire : c'est trop grand.

Desmond Tutu le disait ainsi : faites votre petite part de bien là où vous êtes ; ce sont ces petites parts de bien réunies qui transforment le monde.

Alors soyez le colibri. Une orientation effectuée. Une note de politique améliorée. Un jeune accompagné. Une question d'enquête qui compte enfin ce qui était invisible.

Et voici le secret de l'histoire : quand les autres voient le colibri, certains se mettent eux aussi à porter de l'eau.

Faites de votre mieux. D'autres suivront.`
    },
    quotes: q("maathai", "tutu"),
    analogies: [
      { en: "The hummingbird and the forest fire: one small creature doing its part while others watch.", fr: "Le colibri et l'incendie : une petite créature qui fait sa part pendant que les autres regardent." },
      { en: "Drops of water on a fire: small acts that add up and draw others in.", fr: "Les gouttes d'eau sur le feu : de petits gestes qui s'additionnent et entraînent les autres." }
    ],
    devices: ["story", "anaphora", "question", "callback", "cta"],
    delivery: {
      en: ["Tell the fable slowly, like a story at night; use a slightly different voice for the elephant.", "Say \"I am doing the best I can\" quietly and simply; it is the heart of the speech.", "Deliver the four \"One...\" examples at a steady rhythm."],
      fr: ["Racontez la fable lentement, comme un conte du soir ; prenez une voix un peu différente pour l'éléphant.", "Dites « je fais de mon mieux » doucement et simplement ; c'est le cœur du discours.", "Énoncez les quatre exemples « Un… / Une… » sur un rythme régulier."]
    },
    cta: { en: "Name your \"drop of water\" this week: one concrete contribution to the biggest problem you work on.", fr: "Nommez votre « goutte d'eau » cette semaine : une contribution concrète au plus grand problème sur lequel vous travaillez." },
    reflect: { en: "When did a small action of yours inspire someone else to act?", fr: "Quand un petit geste de votre part a-t-il poussé quelqu'un d'autre à agir ?" }
  },
  {
    id: "s29", theme: "together",
    title: { en: "Shed the First Stage", fr: "Se défaire du premier étage" },
    occasion: { en: "Stepping up to a senior role, such as Representative or Deputy Representative", fr: "Accéder à un poste de direction, comme Représentant ou Représentant adjoint" },
    key: { en: "The habits that got you promoted can hold you back; let them go to rise further.", fr: "Les habitudes qui vous ont valu une promotion peuvent vous freiner ; défaites-vous-en pour aller plus haut." },
    text: {
      en: `A rocket leaving the earth does not keep all of its parts. The first stage, the heaviest, burns hard to lift it off the ground. Then, once it has done its job, it falls away. If the rocket kept it, the extra weight would stop it from ever reaching orbit.

Careers work the same way.

The habits that got you here, being the person with all the answers, checking every detail yourself, saying yes to every request, were your first stage. They lifted you. They earned you this new role.

Marshall Goldsmith, who has coached hundreds of senior executives, sums it up in a phrase: what got you here won't get you there.

At the next level, the job changes. You will not be the best technical expert in the room, and you should not try to be. Your job is to make the experts around you succeed. To delegate instead of doing. To ask instead of telling. To think three years ahead while others handle this week.

That means letting some old strengths go. It feels like losing something. It is actually how you gain altitude.

So I will ask you what Goldsmith asks his clients: what is one habit you need to drop to succeed in your new role? Name it. Tell someone. Ask them to tell you when they see it.

Shed the first stage. Reach orbit.`,
      fr: `Une fusée qui quitte la Terre ne garde pas toutes ses parties. Le premier étage, le plus lourd, brûle intensément pour l'arracher au sol. Puis, une fois sa mission accomplie, il se détache. Si la fusée le gardait, ce poids supplémentaire l'empêcherait d'atteindre l'orbite.

Les carrières fonctionnent de la même façon.

Les habitudes qui vous ont mené ici, être celui qui a toutes les réponses, vérifier chaque détail soi-même, dire oui à chaque demande, ont été votre premier étage. Elles vous ont élevé. Elles vous ont valu ce nouveau poste.

Marshall Goldsmith, qui a accompagné des centaines de dirigeants, le résume en une formule : ce qui vous a amené ici ne vous mènera pas plus loin.

Au niveau suivant, le travail change. Vous ne serez pas le meilleur expert technique de la salle, et vous ne devez pas chercher à l'être. Votre travail est de faire réussir les experts qui vous entourent. Déléguer plutôt que faire. Demander plutôt qu'ordonner. Penser à trois ans pendant que d'autres gèrent la semaine.

Cela signifie renoncer à certaines forces anciennes. On a l'impression de perdre quelque chose. C'est en réalité ainsi que l'on prend de l'altitude.

Je vous pose donc la question que Goldsmith pose à ses clients : quelle est l'habitude que vous devez abandonner pour réussir dans votre nouveau rôle ? Nommez-la. Dites-la à quelqu'un. Demandez-lui de vous prévenir quand il la remarque.

Défaites-vous du premier étage. Atteignez l'orbite.`
    },
    quotes: q("goldsmith", "ziglar"),
    analogies: [
      { en: "Rocket stages: the first stage lifts you, then must fall away for you to reach orbit.", fr: "Les étages d'une fusée : le premier vous élève, puis doit se détacher pour atteindre l'orbite." }
    ],
    devices: ["metaphor", "three", "antithesis", "question", "callback", "cta"],
    delivery: {
      en: ["Build energy through the rocket image, then drop to a calm, personal tone for \"Careers work the same way\".", "Deliver \"To delegate... To ask... To think...\" with an even rhythm.", "Pause before the closing question and look directly at the person or group."],
      fr: ["Faites monter l'énergie avec l'image de la fusée, puis adoptez un ton calme et personnel pour « Les carrières fonctionnent de la même façon ».", "Prononcez « Déléguer… Demander… Penser… » sur un rythme régulier.", "Marquez une pause avant la question finale et regardez directement la personne ou le groupe."]
    },
    cta: { en: "Name one habit to drop in your new role, tell a trusted colleague, and ask them to point it out when they see it.", fr: "Nommez une habitude à abandonner dans votre nouveau rôle, confiez-la à un collègue de confiance et demandez-lui de vous la signaler." },
    reflect: { en: "Which of your strengths has started to become a limitation at your current level?", fr: "Laquelle de vos forces commence à devenir une limite à votre niveau actuel ?" }
  },
  {
    id: "s30", theme: "together",
    title: { en: "Plant Trees for the Next Generation", fr: "Planter des arbres pour la génération suivante" },
    occasion: { en: "Closing a programme, a farewell, or a handover", fr: "Clôture d'un programme, départ ou passation" },
    key: { en: "The true test of leadership is who you develop to carry the work after you.", fr: "Le vrai test du leadership, ce sont les personnes que l'on forme pour poursuivre le travail après soi." },
    text: {
      en: `In many of our communities, people plant mango trees knowing they may never eat the fruit themselves. A mango tree can take years to bear fruit. The person who plants it is thinking of their grandchildren.

Leadership is, in the end, a form of planting.

Myles Munroe taught that the true test of leadership is not only what you build, but who you build: whether someone is ready to carry the work when you leave. An organisation where everything depends on one person is not strong. It is fragile, however brilliant that person may be.

Over this programme, you have grown. You have practised speaking with presence, learned to influence without authority, and led through uncertainty. Now comes the question that matters most: who are you growing?

Think of a relay race. The fastest runner can still lose the race if they drop the baton. The handover is not an afterthought. It is part of the race.

So before this cohort closes, I ask each of you to name one person you will develop over the next year. Give them a stretch task. Share what you learned here. Open doors for them, the way someone once opened doors for you.

We will not all see the fruit of what we plant today. That is fine. Plant anyway.

Plant trees for the next generation.`,
      fr: `Dans beaucoup de nos communautés, on plante des manguiers en sachant qu'on n'en mangera peut-être jamais les fruits. Un manguier peut mettre des années à donner. Celui qui le plante pense à ses petits-enfants.

Le leadership est, au fond, une forme de plantation.

Myles Munroe enseignait que le vrai test du leadership n'est pas seulement ce que l'on bâtit, mais qui l'on fait grandir : y a-t-il quelqu'un de prêt à poursuivre le travail quand on part ? Une organisation où tout dépend d'une seule personne n'est pas solide. Elle est fragile, aussi brillante que soit cette personne.

Au cours de ce programme, vous avez grandi. Vous vous êtes exercés à parler avec présence, vous avez appris à influencer sans autorité, et vous avez dirigé dans l'incertitude. Vient maintenant la question qui compte le plus : qui faites-vous grandir ?

Pensez à une course de relais. Le coureur le plus rapide peut encore perdre la course s'il laisse tomber le témoin. La transmission n'est pas un détail. Elle fait partie de la course.

Alors avant la clôture de cette cohorte, je demande à chacun de vous de nommer une personne qu'il accompagnera au cours de l'année à venir. Confiez-lui une mission stimulante. Partagez ce que vous avez appris ici. Ouvrez-lui des portes, comme quelqu'un vous en a un jour ouvert.

Nous ne verrons pas tous les fruits de ce que nous plantons aujourd'hui. Ce n'est pas grave. Plantons quand même.

Plantons des arbres pour la génération suivante.`
    },
    quotes: q("mandelaEdu", "mlkOthers"),
    analogies: [
      { en: "Planting a mango tree whose fruit you may never eat: leadership as planting for the future.", fr: "Planter un manguier dont on ne mangera peut-être jamais les fruits : le leadership comme plantation pour l'avenir." },
      { en: "The relay baton: the handover is part of the race, not an afterthought.", fr: "Le témoin du relais : la transmission fait partie de la course, ce n'est pas un détail." }
    ],
    devices: ["metaphor", "question", "three", "callback", "cta"],
    delivery: {
      en: ["Speak the mango tree opening warmly and slowly; it sets an emotional tone.", "Pause after \"who are you growing?\" and let the question settle.", "Say \"Plant anyway\" softly, then the final line with quiet conviction."],
      fr: ["Prononcez l'ouverture sur le manguier avec chaleur et lenteur ; elle donne le ton émotionnel.", "Marquez une pause après « qui faites-vous grandir ? » et laissez la question s'installer.", "Dites « Plantons quand même » doucement, puis la dernière phrase avec une conviction tranquille."]
    },
    cta: { en: "Name one person you will develop over the next year and give them a stretch task this month.", fr: "Nommez une personne que vous accompagnerez au cours de l'année à venir et confiez-lui une mission stimulante ce mois-ci." },
    reflect: { en: "Who opened doors for you, and whose doors will you open?", fr: "Qui vous a ouvert des portes, et à qui en ouvrirez-vous ?" }
  }
];

// Leadership self-assessment content, written from prompts/leadership-assessment.md.
// Built on the Creative/Reactive model of Robert J. Anderson and William A.
// Adams (Mastering Leadership, Wiley, 2016). All items, scenarios, profile
// names and texts are original: nothing is taken from the licensed Leadership
// Circle Profile™ questionnaire, norms or report. Text is [English, French].

export const SCALE = { min: 1, max: 5, labels: [["Never", "Rarely", "Sometimes", "Often", "Almost always"], ["Jamais", "Rarement", "Parfois", "Souvent", "Presque toujours"]] };

export const SUMMARIES = [
  { k: "relating", domain: "creative", n: ["Relating", "Relations"] },
  { k: "selfAwareness", domain: "creative", n: ["Self-awareness", "Conscience de soi"] },
  { k: "authenticity", domain: "creative", n: ["Authenticity", "Authenticité"] },
  { k: "systemsAwareness", domain: "creative", n: ["Systems awareness", "Conscience systémique"] },
  { k: "achieving", domain: "creative", n: ["Achieving", "Réalisation"] },
  { k: "complying", domain: "reactive", n: ["Complying", "Conformité"], habit: ["seeking security by meeting others' expectations", "chercher la sécurité en répondant aux attentes des autres"] },
  { k: "protecting", domain: "reactive", n: ["Protecting", "Protection"], habit: ["seeking security by staying distant, critical or right", "chercher la sécurité en restant à distance, dans la critique ou dans la certitude d'avoir raison"] },
  { k: "controlling", domain: "reactive", n: ["Controlling", "Contrôle"], habit: ["seeking security through performance and control", "chercher la sécurité dans la performance et le contrôle"] }
];

// g: growth phrase (Creative), r: habit phrase (Reactive), p: weekly practice.
export const DIMS = [
  { k: "caringConnection", sum: "relating", n: ["Caring connection", "Lien bienveillant"], g: ["building warm, trusting relationships", "nouer des relations chaleureuses et de confiance"], p: ["Have one conversation this week that is only about how a colleague is doing.", "Ayez cette semaine une conversation qui porte uniquement sur la façon dont va un collègue."] },
  { k: "fostersTeamPlay", sum: "relating", n: ["Fosters team play", "Esprit d'équipe"], g: ["sharing leadership with your team", "partager le leadership avec votre équipe"], p: ["Hand one decision to a team member this week and support them through it.", "Confiez cette semaine une décision à un membre de l'équipe et accompagnez-le."] },
  { k: "collaborator", sum: "relating", n: ["Collaborator", "Collaboration"], g: ["finding solutions that work for all sides", "trouver des solutions qui conviennent à toutes les parties"], p: ["Before one negotiation this week, write down what the other side needs most.", "Avant une négociation cette semaine, notez ce dont l'autre partie a le plus besoin."] },
  { k: "mentoringDeveloping", sum: "relating", n: ["Mentoring and developing", "Accompagnement et développement"], g: ["developing the people around you", "faire grandir les personnes autour de vous"], p: ["Give one colleague specific feedback: one thing to keep, one thing to try.", "Donnez à un collègue un retour précis : une chose à garder, une chose à essayer."] },
  { k: "interpersonalIntelligence", sum: "relating", n: ["Interpersonal intelligence", "Intelligence relationnelle"], g: ["handling disagreement and emotions skilfully", "gérer avec habileté les désaccords et les émotions"], p: ["In one disagreement this week, summarise the other view before giving yours.", "Lors d'un désaccord cette semaine, résumez l'autre point de vue avant de donner le vôtre."] },
  { k: "selflessLeader", sum: "selfAwareness", n: ["Selfless leader", "Leadership désintéressé"], g: ["leading for the shared result rather than personal credit", "diriger pour le résultat commun plutôt que pour le mérite personnel"], p: ["Publicly credit a colleague for a success this week.", "Attribuez publiquement une réussite à un collègue cette semaine."] },
  { k: "balance", sum: "selfAwareness", n: ["Balance", "Équilibre"], g: ["keeping a sustainable balance between work and life", "garder un équilibre durable entre travail et vie personnelle"], p: ["Block two hours this week with no meetings and no email, to think.", "Bloquez cette semaine deux heures sans réunion ni courriel, pour réfléchir."] },
  { k: "composure", sum: "selfAwareness", n: ["Composure", "Sang-froid"], g: ["staying calm and clear under pressure", "rester calme et lucide sous pression"], p: ["Before one tense meeting, take two minutes of slow breathing and plan your first sentence.", "Avant une réunion tendue, prenez deux minutes de respiration lente et préparez votre première phrase."] },
  { k: "personalLearner", sum: "selfAwareness", n: ["Personal learner", "Apprentissage personnel"], g: ["learning from feedback and setbacks", "apprendre des retours et des échecs"], p: ["Ask one colleague: what is one thing I could do differently as a leader?", "Demandez à un collègue : quelle chose pourrais-je faire autrement en tant que leader ?"] },
  { k: "integrity", sum: "authenticity", n: ["Integrity", "Intégrité"], g: ["acting consistently with the values you state", "agir en cohérence avec les valeurs que vous affichez"], p: ["Check one decision this week against your three core values before you make it.", "Vérifiez une décision cette semaine au regard de vos trois valeurs essentielles avant de la prendre."] },
  { k: "courageousAuthenticity", sum: "authenticity", n: ["Courageous authenticity", "Authenticité courageuse"], g: ["raising difficult issues and disagreeing openly", "soulever les sujets difficiles et exprimer un désaccord"], p: ["In one meeting this week, state a disagreement with a reason and a proposal.", "Lors d'une réunion cette semaine, exprimez un désaccord avec une raison et une proposition."] },
  { k: "communityConcern", sum: "systemsAwareness", n: ["Community concern", "Sens de la communauté"], g: ["connecting your work to the communities you serve", "relier votre travail aux populations que vous servez"], p: ["Open your next team meeting with one example of impact on the people you serve.", "Ouvrez votre prochaine réunion d'équipe par un exemple d'impact sur les personnes que vous servez."] },
  { k: "sustainableProductivity", sum: "systemsAwareness", n: ["Sustainable productivity", "Productivité durable"], g: ["achieving results without exhausting people", "obtenir des résultats sans épuiser les équipes"], p: ["Review your team's workload for the next month and remove or delay one task.", "Revoyez la charge de l'équipe pour le mois à venir et supprimez ou reportez une tâche."] },
  { k: "systemsThinker", sum: "systemsAwareness", n: ["Systems thinker", "Pensée systémique"], g: ["fixing root causes rather than symptoms", "traiter les causes profondes plutôt que les symptômes"], p: ["Pick one recurring problem and map its causes with the people involved.", "Choisissez un problème récurrent et cartographiez ses causes avec les personnes concernées."] },
  { k: "strategicFocus", sum: "achieving", n: ["Strategic focus", "Orientation stratégique"], g: ["linking daily priorities to long-term strategy", "relier les priorités quotidiennes à la stratégie à long terme"], p: ["Write three sentences linking this month's priorities to your strategy, and share them.", "Rédigez trois phrases reliant les priorités du mois à votre stratégie, et partagez-les."] },
  { k: "purposefulVisionary", sum: "achieving", n: ["Purposeful and visionary", "Sens et vision"], g: ["communicating a clear, inspiring vision", "communiquer une vision claire et mobilisatrice"], p: ["Tell your team, in one minute, where you are going and why it matters.", "Dites en une minute à votre équipe où vous allez et pourquoi c'est important."] },
  { k: "achievesResults", sum: "achieving", n: ["Achieves results", "Obtention de résultats"], g: ["turning plans into delivered results", "transformer les plans en résultats concrets"], p: ["Choose one stalled item and agree its next step, owner and date this week.", "Choisissez un dossier bloqué et fixez cette semaine sa prochaine étape, son responsable et sa date."] },
  { k: "decisiveness", sum: "achieving", n: ["Decisiveness", "Capacité de décision"], g: ["deciding in time, even with incomplete information", "décider à temps, même avec des informations incomplètes"], p: ["Make one pending decision this week, and write down the assumptions you made.", "Prenez cette semaine une décision en attente et notez les hypothèses retenues."] },
  { k: "conservative", sum: "complying", n: ["Conservative", "Conformisme"], r: ["reliance on established procedures", "attachement aux procédures établies"], p: ["Propose one improvement to a procedure that no longer serves its purpose.", "Proposez une amélioration d'une procédure qui ne remplit plus son rôle."] },
  { k: "pleasing", sum: "complying", n: ["Pleasing", "Besoin de plaire"], r: ["need for approval", "besoin d'approbation"], p: ["Say no to one request this week, with a reason and an alternative.", "Refusez une demande cette semaine, avec une raison et une autre option."] },
  { k: "belonging", sum: "complying", n: ["Belonging", "Besoin d'appartenance"], r: ["tendency to go along with the group", "tendance à suivre l'avis du groupe"], p: ["In one meeting, give your view before you hear what the most senior person thinks.", "Lors d'une réunion, donnez votre avis avant d'entendre celui de la personne la plus haut placée."] },
  { k: "passive", sum: "complying", n: ["Passive", "Passivité"], r: ["waiting for others to act", "attente que les autres agissent"], p: ["Take one initiative this week without waiting to be asked.", "Prenez une initiative cette semaine sans attendre qu'on vous le demande."] },
  { k: "arrogance", sum: "protecting", n: ["Arrogance", "Arrogance"], r: ["need to be the expert in the room", "besoin d'avoir toujours raison"], p: ["In your next meeting, ask for two ideas before offering yours.", "Lors de votre prochaine réunion, demandez deux idées avant de proposer la vôtre."] },
  { k: "critical", sum: "protecting", n: ["Critical", "Esprit critique excessif"], r: ["critical tone", "ton critique"], p: ["In your next review of someone's work, give two positive points before one criticism.", "Lors de votre prochaine relecture du travail d'un collègue, citez deux points positifs avant une critique."] },
  { k: "distance", sum: "protecting", n: ["Distance", "Distance"], r: ["emotional distance", "distance émotionnelle"], p: ["Share with your team one thing you find difficult and how you are handling it.", "Partagez avec votre équipe une difficulté que vous rencontrez et la façon dont vous la gérez."] },
  { k: "perfect", sum: "controlling", n: ["Perfect", "Perfectionnisme"], r: ["perfectionism", "perfectionnisme"], p: ["Send one document this week when it is good enough, not perfect.", "Envoyez cette semaine un document quand il est suffisamment bon, pas parfait."] },
  { k: "driven", sum: "controlling", n: ["Driven", "Surinvestissement"], r: ["overwork", "surcharge de travail"], p: ["Set a finishing time for three evenings this week and keep it.", "Fixez une heure de fin pour trois soirées cette semaine et respectez-la."] },
  { k: "ambition", sum: "controlling", n: ["Ambition", "Ambition"], r: ["focus on personal advancement", "focalisation sur la progression personnelle"], p: ["Help a peer succeed on something that brings you no credit.", "Aidez un pair à réussir quelque chose qui ne vous rapporte aucun mérite."] },
  { k: "autocratic", sum: "controlling", n: ["Autocratic", "Autoritarisme"], r: ["tendency to decide alone", "tendance à décider sans consulter"], p: ["Before your next decision, ask the team for options and choose with them.", "Avant votre prochaine décision, demandez des options à l'équipe et choisissez avec elle."] }
];

// Two original items per dimension. Agreeing always means "more of this
// dimension"; there are no reverse-scored items.
export const ITEMS = [
  { id: "c01", dim: "caringConnection", en: "I take time to find out how colleagues are really doing, beyond the work.", fr: "Je prends le temps de savoir comment vont vraiment mes collègues, au-delà du travail." },
  { id: "c02", dim: "caringConnection", en: "People come to me when something is difficult for them.", fr: "Les gens viennent me voir quand quelque chose est difficile pour eux." },
  { id: "c03", dim: "fostersTeamPlay", en: "I give the team space to lead parts of the work, not just carry out tasks.", fr: "Je laisse l'équipe piloter une partie du travail, pas seulement exécuter des tâches." },
  { id: "c04", dim: "fostersTeamPlay", en: "I make sure every member of my team has a say in our decisions.", fr: "Je veille à ce que chaque membre de l'équipe ait voix au chapitre dans nos décisions." },
  { id: "c05", dim: "collaborator", en: "When interests differ, I look for a solution both sides can accept.", fr: "Quand les intérêts divergent, je cherche une solution acceptable pour les deux parties." },
  { id: "c06", dim: "collaborator", en: "I involve other units early when a decision affects them.", fr: "J'associe tôt les autres services quand une décision les concerne." },
  { id: "c07", dim: "mentoringDeveloping", en: "I tell colleagues specifically what they did well and what to try next.", fr: "Je dis précisément à mes collègues ce qu'ils ont bien fait et ce qu'ils pourraient essayer ensuite." },
  { id: "c08", dim: "mentoringDeveloping", en: "I give people stretching assignments and support them along the way.", fr: "Je confie des missions qui font grandir et j'accompagne les personnes pendant ces missions." },
  { id: "c09", dim: "interpersonalIntelligence", en: "Before arguing my position, I check that I have understood the other person's concerns.", fr: "Avant de défendre ma position, je vérifie que j'ai bien compris les préoccupations de l'autre." },
  { id: "c10", dim: "interpersonalIntelligence", en: "I deal with tensions in the team early, before they grow.", fr: "J'aborde tôt les tensions dans l'équipe, avant qu'elles ne s'aggravent." },
  { id: "c11", dim: "selflessLeader", en: "I give the credit for successes to the people who did the work.", fr: "J'attribue le mérite des réussites aux personnes qui ont fait le travail." },
  { id: "c12", dim: "selflessLeader", en: "I am comfortable when the result matters more than my own visibility.", fr: "Je suis à l'aise quand le résultat compte plus que ma propre visibilité." },
  { id: "c13", dim: "balance", en: "I block time in my week to reflect, not only to act.", fr: "Je réserve du temps dans ma semaine pour réfléchir, pas seulement pour agir." },
  { id: "c14", dim: "balance", en: "My workload leaves room for my family, my health and life outside work.", fr: "Ma charge de travail laisse de la place à ma famille, à ma santé et à ma vie hors du travail." },
  { id: "c15", dim: "composure", en: "When a deadline or a crisis hits, I keep a calm tone and a clear head.", fr: "Quand une échéance ou une crise survient, je garde un ton calme et les idées claires." },
  { id: "c16", dim: "composure", en: "In tense meetings, I help the group slow down and focus.", fr: "Dans les réunions tendues, j'aide le groupe à ralentir et à se recentrer." },
  { id: "c17", dim: "personalLearner", en: "After a setback, I review what happened and change how I work.", fr: "Après un échec, j'analyse ce qui s'est passé et je change ma façon de travailler." },
  { id: "c18", dim: "personalLearner", en: "I ask for feedback on my own leadership, even when it is uncomfortable.", fr: "Je demande des retours sur mon propre leadership, même quand c'est inconfortable." },
  { id: "c19", dim: "integrity", en: "Colleagues could predict my choices from the values I state.", fr: "Mes collègues pourraient prévoir mes choix à partir des valeurs que j'affiche." },
  { id: "c20", dim: "integrity", en: "I keep my commitments, even when it costs me.", fr: "Je tiens mes engagements, même quand cela me coûte." },
  { id: "c21", dim: "courageousAuthenticity", en: "I disagree openly with a senior colleague when I believe they are wrong.", fr: "J'exprime ouvertement mon désaccord avec un supérieur quand je pense qu'il se trompe." },
  { id: "c22", dim: "courageousAuthenticity", en: "I put sensitive problems on the table when they block the work.", fr: "Je mets les problèmes sensibles sur la table quand ils bloquent le travail." },
  { id: "c23", dim: "communityConcern", en: "I consider how our decisions affect the communities we serve, not only our targets.", fr: "Je tiens compte de l'effet de nos décisions sur les populations que nous servons, pas seulement de nos objectifs chiffrés." },
  { id: "c24", dim: "communityConcern", en: "I see my work as a contribution to something larger than my organisation.", fr: "Je vois mon travail comme une contribution à quelque chose de plus grand que mon organisation." },
  { id: "c25", dim: "sustainableProductivity", en: "I plan workloads so the team can keep its pace all year, not just this month.", fr: "Je planifie la charge de travail pour que l'équipe tienne son rythme toute l'année, pas seulement ce mois-ci." },
  { id: "c26", dim: "sustainableProductivity", en: "I weigh quick wins against the long-term health of the programme.", fr: "Je mets en balance les gains rapides et la santé du programme à long terme." },
  { id: "c27", dim: "systemsThinker", en: "I look for the root cause of recurring problems instead of fixing each one separately.", fr: "Je cherche la cause profonde des problèmes récurrents au lieu de les régler un par un." },
  { id: "c28", dim: "systemsThinker", en: "I change processes so that good results no longer depend on extra effort.", fr: "Je modifie les processus pour que les bons résultats ne dépendent plus d'efforts exceptionnels." },
  { id: "c29", dim: "strategicFocus", en: "I can explain how today's priorities connect to our strategy for the next three years.", fr: "Je sais expliquer comment les priorités d'aujourd'hui s'inscrivent dans notre stratégie à trois ans." },
  { id: "c30", dim: "strategicFocus", en: "I follow developments outside my organisation that could change our work.", fr: "Je suis les évolutions extérieures à mon organisation qui pourraient changer notre travail." },
  { id: "c31", dim: "purposefulVisionary", en: "I can describe, in a few sentences, the future my team is working towards.", fr: "Je sais décrire, en quelques phrases, l'avenir vers lequel travaille mon équipe." },
  { id: "c32", dim: "purposefulVisionary", en: "Colleagues tell me I give meaning to the work we do.", fr: "Mes collègues me disent que je donne du sens au travail que nous faisons." },
  { id: "c33", dim: "achievesResults", en: "I deliver what I commit to, on time and to the expected quality.", fr: "Je livre ce à quoi je m'engage, dans les délais et avec la qualité attendue." },
  { id: "c34", dim: "achievesResults", en: "I set clear targets and follow them up until they are met.", fr: "Je fixe des objectifs clairs et j'en assure le suivi jusqu'à ce qu'ils soient atteints." },
  { id: "c35", dim: "decisiveness", en: "I make decisions even when some information is still missing.", fr: "Je prends des décisions même quand certaines informations manquent encore." },
  { id: "c36", dim: "decisiveness", en: "When a choice is needed, I do not let it wait for the next meeting.", fr: "Quand un choix s'impose, je ne le reporte pas à la réunion suivante." },
  { id: "r01", dim: "conservative", en: "I prefer established procedures, even when a new approach might work better.", fr: "Je préfère les procédures établies, même quand une nouvelle approche pourrait mieux fonctionner." },
  { id: "r02", dim: "conservative", en: "I wait for clear instructions before changing how things are done.", fr: "J'attends des instructions claires avant de changer la façon de faire." },
  { id: "r03", dim: "pleasing", en: "I find it hard to say no to a request, even when my plate is already full.", fr: "J'ai du mal à refuser une demande, même quand ma charge est déjà pleine." },
  { id: "r04", dim: "pleasing", en: "I stay uneasy for a long time when someone is disappointed in me.", fr: "Je reste longtemps mal à l'aise quand quelqu'un est déçu de moi." },
  { id: "r05", dim: "belonging", en: "To keep the peace, I go along with the group's view even when I see it differently.", fr: "Pour préserver l'harmonie, je me range à l'avis du groupe même quand je vois les choses autrement." },
  { id: "r06", dim: "belonging", en: "I soften my opinion when I sense that a senior person disagrees.", fr: "J'atténue mon avis quand je sens qu'une personne plus haut placée n'est pas d'accord." },
  { id: "r07", dim: "passive", en: "I feel that what happens to my projects depends mostly on others.", fr: "J'ai le sentiment que le sort de mes projets dépend surtout des autres." },
  { id: "r08", dim: "passive", en: "I hold back from taking a position until others have taken theirs.", fr: "J'hésite à prendre position tant que les autres n'ont pas pris la leur." },
  { id: "r09", dim: "arrogance", en: "I find it hard to accept that a junior colleague's idea is better than mine.", fr: "J'ai du mal à admettre que l'idée d'un collègue moins expérimenté soit meilleure que la mienne." },
  { id: "r10", dim: "arrogance", en: "I like to be seen as the person who knows most in the room.", fr: "J'aime qu'on me considère comme la personne qui en sait le plus dans la salle." },
  { id: "r11", dim: "critical", en: "I point out the flaws in a proposal before I mention what is good about it.", fr: "Je relève les défauts d'une proposition avant d'en citer les points positifs." },
  { id: "r12", dim: "critical", en: "My comments can come across as sharper than I intend.", fr: "Mes remarques peuvent paraître plus sèches que je ne le voudrais." },
  { id: "r13", dim: "distance", en: "I keep my feelings to myself at work.", fr: "Je garde mes émotions pour moi au travail." },
  { id: "r14", dim: "distance", en: "I prefer to work problems out on my own rather than with the team.", fr: "Je préfère régler les problèmes de mon côté plutôt qu'avec l'équipe." },
  { id: "r15", dim: "perfect", en: "I rework documents many times before I let them go.", fr: "Je retravaille longuement un document avant de le laisser partir." },
  { id: "r16", dim: "perfect", en: "I am hard on myself when a result is good but not excellent.", fr: "Je m'en veux quand un résultat est bon mais pas excellent." },
  { id: "r17", dim: "driven", en: "I regularly work evenings or weekends to keep up.", fr: "Je travaille régulièrement le soir ou le week-end pour tenir le rythme." },
  { id: "r18", dim: "driven", en: "I feel guilty when I am not producing something.", fr: "Je culpabilise dès que je ne produis rien." },
  { id: "r19", dim: "ambition", en: "I compare my career progress with that of my peers.", fr: "Je compare l'avancement de ma carrière à celui de mes pairs." },
  { id: "r20", dim: "ambition", en: "Recognition and promotion matter a great deal to me.", fr: "La reconnaissance et la promotion comptent beaucoup pour moi." },
  { id: "r21", dim: "autocratic", en: "When time is short, I decide without consulting and inform the team afterwards.", fr: "Quand le temps presse, je tranche sans consulter et j'informe l'équipe ensuite." },
  { id: "r22", dim: "autocratic", en: "I step in and take over when the team is not moving fast enough.", fr: "Je reprends la main quand l'équipe n'avance pas assez vite." }
];

// Workplace scenarios: four responses, one Creative and one per Reactive
// summary, in varied order. The participant picks the closest to what they
// would actually do.
export const SCENARIOS = [
  { id: "s1", t: ["In a meeting with partners, a ministry director proposes a timeline you believe is unrealistic.", "Lors d'une réunion avec des partenaires, une directrice de ministère propose un calendrier que vous jugez irréaliste."], o: [
    { sum: "complying", t: ["Agree in the meeting to keep a good relationship, and find a way to cope afterwards.", "Accepter en réunion pour préserver la relation, et trouver ensuite un moyen de s'adapter."] },
    { sum: "authenticity", t: ["Say respectfully that you see a risk, suggest an alternative and offer to discuss it after the meeting.", "Dire avec respect que vous voyez un risque, proposer une autre option et offrir d'en discuter après la réunion."] },
    { sum: "controlling", t: ["Insist that the timeline must change before anything else is discussed.", "Insister pour que le calendrier soit modifié avant d'aborder quoi que ce soit d'autre."] },
    { sum: "protecting", t: ["Stay quiet and note privately that the plan will not work.", "Vous taire et noter pour vous-même que le plan ne fonctionnera pas."] }] },
  { id: "s2", t: ["Two members of your team keep clashing over a shared task.", "Deux membres de votre équipe s'opposent sans cesse sur une tâche commune."], o: [
    { sum: "controlling", t: ["Split the task yourself and tell each of them exactly what to do.", "Répartir vous-même la tâche et dire à chacun exactement ce qu'il doit faire."] },
    { sum: "protecting", t: ["Tell them you expect professionals to sort this out themselves.", "Leur dire que vous attendez de professionnels qu'ils règlent cela entre eux."] },
    { sum: "relating", t: ["Bring them together, help each explain their concerns, and agree on roles.", "Les réunir, aider chacun à exprimer ses préoccupations, et convenir des rôles."] },
    { sum: "complying", t: ["Avoid taking sides and wait for things to settle down.", "Éviter de prendre parti et attendre que les choses se calment."] }] },
  { id: "s3", t: ["A report your team owes a donor will be a week late.", "Un rapport que votre équipe doit à un bailleur aura une semaine de retard."], o: [
    { sum: "achieving", t: ["Tell the donor now, explain the cause and propose a new date with a plan.", "Prévenir le bailleur dès maintenant, expliquer la cause et proposer une nouvelle date avec un plan."] },
    { sum: "complying", t: ["Work through the nights so that no one is disappointed.", "Travailler la nuit pour ne décevoir personne."] },
    { sum: "protecting", t: ["Explain that the delay comes from inputs other teams sent late.", "Expliquer que le retard vient de contributions envoyées tardivement par d'autres équipes."] },
    { sum: "controlling", t: ["Take the report back and rewrite it yourself.", "Reprendre le rapport et le réécrire vous-même."] }] },
  { id: "s4", t: ["A partner tells you, in front of your team, that your approach is not working.", "Un partenaire vous dit, devant votre équipe, que votre approche ne fonctionne pas."], o: [
    { sum: "protecting", t: ["Point out the weaknesses in the partner's own work.", "Relever les faiblesses du travail du partenaire lui-même."] },
    { sum: "selfAwareness", t: ["Ask for specific examples, thank them and look at what you could change.", "Demander des exemples précis, le remercier et examiner ce que vous pourriez changer."] },
    { sum: "complying", t: ["Agree with everything to preserve the relationship.", "Approuver tout ce qu'il dit pour préserver la relation."] },
    { sum: "controlling", t: ["Prepare a detailed case showing that your approach is right.", "Préparer un argumentaire détaillé démontrant que votre approche est la bonne."] }] },
  { id: "s5", t: ["A senior manager asks you to lead a new initiative while your team is already at full capacity.", "Une responsable de haut niveau vous demande de piloter une nouvelle initiative alors que votre équipe est déjà à pleine capacité."], o: [
    { sum: "complying", t: ["Accept and absorb it in your own evenings.", "Accepter et l'absorber sur vos soirées."] },
    { sum: "controlling", t: ["Accept and push the team to absorb it without moving other deadlines.", "Accepter et pousser l'équipe à l'absorber sans décaler les autres échéances."] },
    { sum: "systemsAwareness", t: ["Explain the team's workload and ask which current priority should give way.", "Expliquer la charge de l'équipe et demander quelle priorité actuelle doit céder la place."] },
    { sum: "protecting", t: ["Accept, but give it as little attention as possible.", "Accepter, mais y consacrer le moins d'attention possible."] }] },
  { id: "s6", t: ["You must choose between two sites for a programme by tomorrow, and the data are incomplete.", "Vous devez choisir entre deux sites pour un programme d'ici demain, et les données sont incomplètes."], o: [
    { sum: "protecting", t: ["Tell the team the data are too poor for a responsible decision and stay out of it.", "Dire à l'équipe que les données sont trop faibles pour une décision responsable et vous tenir à l'écart."] },
    { sum: "controlling", t: ["Choose the option you favoured from the start and move on.", "Choisir l'option que vous préfériez dès le départ et passer à autre chose."] },
    { sum: "complying", t: ["Ask your manager to make the decision.", "Demander à votre supérieur de prendre la décision."] },
    { sum: "achieving", t: ["Decide on the best evidence available, state your assumptions and set a date to review.", "Décider sur la base des meilleures données disponibles, expliciter vos hypothèses et fixer une date de révision."] }] }
];

export const OUTCOME = [
  { id: "o1", en: "My team reaches the goals we set together.", fr: "Mon équipe atteint les objectifs que nous fixons ensemble." },
  { id: "o2", en: "The people I work with would say I make them more effective.", fr: "Les personnes avec qui je travaille diraient que je les rends plus efficaces." }
];

// Modules each growth area or Reactive pattern points to, in order of priority.
export const MAPPING = {
  caringConnection: ["m4", "m11"], fostersTeamPlay: ["m4", "m11"], collaborator: ["m4", "m11"],
  mentoringDeveloping: ["m11"], interpersonalIntelligence: ["m2", "m4", "m7"],
  selflessLeader: ["m1", "m11"], personalLearner: ["m1", "m11"],
  balance: ["m1", "m2", "m7"], composure: ["m1", "m2", "m7"],
  integrity: ["m1", "m8"], courageousAuthenticity: ["m6", "m5", "m10"],
  communityConcern: ["m8", "m11"], sustainableProductivity: ["m9", "m3"], systemsThinker: ["m9", "m3"],
  strategicFocus: ["m3", "m10"], purposefulVisionary: ["m8", "m5"],
  achievesResults: ["m6", "m7"], decisiveness: ["m6", "m7"],
  complying: ["m1", "m6", "m4", "m10"], protecting: ["m2", "m4", "m11"], controlling: ["m11", "m4", "m1"]
};

// Growth areas that add the Vocal Training track.
export const VOCAL_DIMS = ["composure", "courageousAuthenticity", "purposefulVisionary"];

// A first action for each module in the cart.
export const FIRST_ACTION = {
  m1: ["Write your three core values with one example of each from last month.", "Écrivez vos trois valeurs essentielles avec un exemple de chacune tiré du mois dernier."],
  m2: ["Rate yourself on composure, clarity, brevity and listening, and choose one to work on.", "Évaluez-vous sur le sang-froid, la clarté, la concision et l'écoute, et choisissez un point à travailler."],
  m3: ["Rewrite one recent email so that the bottom line comes first.", "Réécrivez un courriel récent pour que l'essentiel arrive en premier."],
  m4: ["Map the five people whose support you need most, by influence and interest.", "Cartographiez les cinq personnes dont le soutien vous est le plus nécessaire, selon leur influence et leur intérêt."],
  m5: ["Record a two-minute talk and note your opening, pace and pauses.", "Enregistrez une intervention de deux minutes et notez votre accroche, votre débit et vos pauses."],
  m6: ["Prepare a one-page decision note for your manager with options and a recommendation.", "Préparez pour votre supérieur une note de décision d'une page avec des options et une recommandation."],
  m7: ["Draft a holding statement for a crisis your office could realistically face.", "Rédigez une déclaration d'attente pour une crise que votre bureau pourrait réellement connaître."],
  m8: ["Write your team's purpose in two sentences and test it with a colleague.", "Écrivez la raison d'être de votre équipe en deux phrases et testez-la auprès d'un collègue."],
  m9: ["Draw the formal and informal network around one decision you need.", "Dessinez le réseau formel et informel autour d'une décision dont vous avez besoin."],
  m10: ["Prepare a situation–task–action–result story for three key competencies.", "Préparez un récit situation-tâche-action-résultat pour trois compétences clés."],
  m11: ["Hold one coaching conversation using the goal–reality–options–way forward questions.", "Menez une conversation de coaching avec les questions objectif, réalité, options et voie à suivre."],
  vocal: ["Do the ten-minute vocal warm-up before your next meeting.", "Faites l'échauffement vocal de dix minutes avant votre prochaine réunion."],
  eng: ["Record a two-minute work briefing in English as your baseline.", "Enregistrez un point de situation de deux minutes en anglais comme point de départ."],
  fra: ["Record a two-minute work briefing in French as your baseline.", "Enregistrez un point de situation de deux minutes en français comme point de départ."]
};

// Six leadership profiles with original names. Patterns of behaviour, never
// personality or worth.
export const PROFILES = [
  { id: "integrated", name: ["Integrated leader", "Leadership intégré"],
    d: ["You lead mostly from purpose and relationships rather than from fear of failure or a need for approval. Your Creative competencies outweigh your Reactive habits, and both people and results are in view. Your development is about depth: using your strengths more deliberately and helping others grow.", "Vous dirigez surtout à partir du sens et des relations, plutôt que par peur de l'échec ou besoin d'approbation. Vos compétences créatives l'emportent sur vos habitudes réactives, et vous gardez en vue les personnes comme les résultats. Votre développement porte sur la profondeur : utiliser vos forces plus délibérément et faire grandir les autres."],
    s: [["A clear sense of purpose", "Balanced attention to people and results"], ["Un sens clair de la finalité", "Une attention équilibrée aux personnes et aux résultats"]],
    risk: ["You may assume others share your clarity and move faster than they can follow.", "Vous pouvez supposer que les autres partagent votre clarté et avancer plus vite qu'ils ne peuvent suivre."],
    dir: ["Grow other leaders: coach, delegate and build the next generation.", "Faites grandir d'autres leaders : coachez, déléguez et préparez la relève."] },
  { id: "harmoniser", name: ["Harmonising leader", "Leadership d'harmonie"],
    d: ["You build trust and keep teams together, and people feel safe with you. Under pressure, your answers suggest you may seek security by meeting others' expectations: agreeing to keep the peace, saying yes too often or waiting for others' views. Your development is about adding courage and decisiveness to your warmth.", "Vous créez la confiance et soudez les équipes, et les gens se sentent en sécurité avec vous. Sous pression, vos réponses suggèrent que vous cherchez parfois la sécurité en répondant aux attentes des autres : approuver pour préserver l'harmonie, dire oui trop souvent ou attendre l'avis des autres. Votre développement consiste à ajouter le courage et la décision à votre chaleur."],
    s: [["Trust and loyalty in the team", "Attention to relationships and harmony"], ["La confiance et la loyauté dans l'équipe", "L'attention aux relations et à l'harmonie"]],
    risk: ["Difficult issues stay unspoken, and your workload grows because you rarely say no.", "Les sujets difficiles restent tus, et votre charge de travail augmente parce que vous refusez rarement."],
    dir: ["Speak earlier and more directly: state your view, decline what you cannot do well, and decide.", "Prenez la parole plus tôt et plus directement : donnez votre avis, refusez ce que vous ne pouvez pas bien faire, et décidez."] },
  { id: "guarded", name: ["Guarded expert", "Expertise en retrait"],
    d: ["You bring rigour, independence and expertise, and you see weaknesses others miss. Under pressure, your answers suggest you may protect yourself by staying distant, critical or certain of being right. Your development is about turning expertise into influence by connecting with people and inviting their ideas.", "Vous apportez rigueur, indépendance et expertise, et vous voyez des faiblesses que d'autres ne voient pas. Sous pression, vos réponses suggèrent que vous vous protégez parfois en restant à distance, dans la critique ou dans la certitude d'avoir raison. Votre développement consiste à transformer l'expertise en influence, en allant vers les autres et en sollicitant leurs idées."],
    s: [["Analytical rigour and high standards", "Independent judgement"], ["La rigueur d'analyse et l'exigence", "L'indépendance de jugement"]],
    risk: ["People stop bringing you ideas or problems, and your expertise reaches fewer people.", "Les gens cessent de vous apporter idées et problèmes, et votre expertise touche moins de personnes."],
    dir: ["Lead through connection: ask before you advise, recognise others' contributions and share more of yourself.", "Dirigez par le lien : interrogez avant de conseiller, reconnaissez les contributions des autres et partagez davantage de vous-même."] },
  { id: "driving", name: ["Driving achiever", "Leadership de performance"],
    d: ["You deliver. You set high standards, work hard and make things happen. Under pressure, your answers suggest you may seek security through performance and control: doing things yourself, pushing harder or deciding alone. Your development is about achieving through others, sustainably.", "Vous obtenez des résultats. Vous fixez des standards élevés, travaillez dur et faites avancer les choses. Sous pression, vos réponses suggèrent que vous cherchez parfois la sécurité dans la performance et le contrôle : faire vous-même, pousser plus fort ou décider seul. Votre développement consiste à réussir à travers les autres, de façon durable."],
    s: [["Drive and reliability on results", "High standards"], ["L'énergie et la fiabilité sur les résultats", "L'exigence"]],
    risk: ["You carry too much, the team waits for your decisions, and the pace becomes unsustainable.", "Vous portez trop, l'équipe attend vos décisions, et le rythme devient intenable."],
    dir: ["Delegate, coach and influence rather than direct, and protect your own balance.", "Déléguez, coachez et influencez plutôt que diriger, et préservez votre propre équilibre."] },
  { id: "people", name: ["People-centred builder", "Leadership relationnel"],
    d: ["Your strength is people: you connect with, support and develop those around you. Your answers suggest that strategic focus, decisiveness or delivery are less developed than your relational skills. Your development is about matching your care for people with clear direction and results.", "Votre force, ce sont les personnes : vous créez du lien, soutenez et faites grandir votre entourage. Vos réponses suggèrent que l'orientation stratégique, la décision ou l'exécution sont moins développées que vos compétences relationnelles. Votre développement consiste à associer à votre attention aux personnes une direction claire et des résultats."],
    s: [["Caring relationships and team spirit", "Developing others"], ["Des relations bienveillantes et l'esprit d'équipe", "Le développement des autres"]],
    risk: ["Decisions and priorities drift because you try to keep everyone on board.", "Les décisions et les priorités dérivent parce que vous cherchez à embarquer tout le monde."],
    dir: ["Add direction: set priorities, decide in time and follow results through.", "Donnez une direction : fixez les priorités, décidez à temps et suivez les résultats jusqu'au bout."] },
  { id: "strategic", name: ["Strategic executor", "Leadership d'exécution stratégique"],
    d: ["Your strength is getting the work done: you think strategically, decide and deliver. Your answers suggest that relating to people (teamwork, collaboration and developing others) is less developed than your task skills. Your development is about bringing people with you.", "Votre force est de faire avancer le travail : vous pensez stratégie, décidez et livrez. Vos réponses suggèrent que la relation aux autres (travail d'équipe, collaboration, développement des personnes) est moins développée que vos compétences d'exécution. Votre développement consiste à emmener les autres avec vous."],
    s: [["Strategic and results focus", "Decisiveness"], ["L'orientation stratégique et les résultats", "La capacité de décision"]],
    risk: ["People comply but do not commit, and the team depends on you.", "Les gens obéissent sans s'engager, et l'équipe dépend de vous."],
    dir: ["Invest in relationships: listen, involve others in decisions and develop your team.", "Investissez dans les relations : écoutez, associez les autres aux décisions et faites grandir votre équipe."] }
];

export const PATTERN_PROFILE = { complying: "harmoniser", protecting: "guarded", controlling: "driving" };

// Thresholds. "self" scores are averages on the 1–5 scale; "licensed"
// scores are percentiles converted to the same scale (1 + percentile / 25).
export const THRESHOLDS = {
  creativeLed: 2.0, reactiveLed: 1.0, rtBalance: 0.4, scenarioPattern: 2,
  reactivePattern: { self: 2.5, licensed: 3.0 },
  blindSpotPercentile: 25
};

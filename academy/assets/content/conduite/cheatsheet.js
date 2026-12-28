/* Cheat sheet: Conduite du changement et innovation (conduite) */
(function () {
  function L(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function F(s) { return L(s, s, s); }
  var B = function (x) { return '<bdi dir="ltr">(' + x + ')</bdi>'; };
  function H(en, fr, aeb) { return { t: "h2", text: L(en, fr, aeb) }; }
  var STEP = L("Step", "Étape", "المرحلة"), CONTENT = L("Content", "Contenu", "المحتوى");

  window.SHCheat = window.SHCheat || {};
  window.SHCheat.conduite = [
    H("The exam method in one table", "La méthode d'examen en un tableau", "منهجية الامتحان في جدول"),
    { t: "table", head: [L("Question (points)", "Question (points)", "السؤال"), L("What to write", "Ce qu'il faut écrire", "شنوّة تكتب")], rows: [
      [L("1. Framing (8 or 9)", "1. Cadrage (8 ou 9)", "1. التأطير <bdi dir=\"ltr\">(Cadrage)</bdi>"), F("Demandeur ; élément déclencheur ; objectif n (la demande) ; n+1 (« pourquoi ? ») ; n+2 (enjeu final) ; résultats attendus de n+1 (observables) ; contraintes / ressources ; solutions tentées.")],
      [L("2. Modelling (4)", "2. Modélisation (4)", "2. النمذجة <bdi dir=\"ltr\">(Modélisation)</bdi>"), F("Schéma synchronique : tous les acteurs, relations avec légende (flux, blocage, pas de communication, conflit, influence) + commentaire de 1-2 phrases.")],
      [L("3. Strategy (4)", "3. Stratégie (4)", "3. الاستراتيجية <bdi dir=\"ltr\">(Stratégie)</bdi>"), F("Évolutif ou rupture + le principe nommé, justifié par le contexte du texte. Viser n+1, pas n.")],
      [L("4. Actions (3 or 4)", "4. Actions (3 ou 4)", "4. الأفعال"), F("Choisir les acteurs, organiser, informer, lancer au bon moment ; + régulations (anticipation, temps réel, différé).")]
    ] },
    H("Change models compared", "Les modèles comparés", "مقارنة النماذج"),
    { t: "table", head: [L("Model", "Modèle", "النموذج"), L("Focus", "Centre", "التركيز"), L("Steps", "Étapes", "المراحل"), L("Use it when", "À utiliser quand", "وقتاش")], rows: [
      [F("Lewin"), L("Organisation as a balance of forces; persuasion", "L'organisation comme équilibre de forces ; persuasion", "توازن قوى؛ إقناع"), F("Dégel, changement, regel ; 7 étapes : cible, argumentaire, médias, relais, expérimentations, focus groupes, engagement"), L("you need a simple global frame", "on veut un cadre global simple", "إطار بسيط")],
      [F("Kotter (1996)"), L("Leadership and organisation-wide steps", "Leadership et étapes à l'échelle de l'organisation", "القيادة <bdi dir=\"ltr\">(Leadership)</bdi>"), F("1 urgence, 2 coalition, 3 vision, 4 communiquer, 5 inciter à l'action / lever les obstacles, 6 victoires rapides, 7 consolider, 8 ancrer dans la culture"), L("a big change that must be led from the top", "un grand changement à conduire par le haut", "تغيير كبير من الفوق")],
      [F("ADKAR (Prosci)"), L("The individual", "L'individu", "الفرد"), F("Awareness, Desire, Knowledge, Ability, Reinforcement"), L("you must find where each person is blocked", "on doit trouver où bloque chaque personne", "وين يتبلوكا كل واحد")],
      [F("Kübler-Ross"), L("Emotions over time", "Les émotions dans le temps", "المشاعر"), F("Choc / déni, colère, marchandage, dépression, acceptation, engagement ; rôles : informer, guider, encourager, reconnaître"), L("you must accompany the dip", "on doit accompagner le creux", "نرافقو الحفرة")]
    ], caption: L("Common point (exam 2026): they all propose a progressive and structured approach.", "Point commun (examen 2026) : ils proposent tous une démarche progressive et structurée.", "النقطة المشتركة: منهجية تدريجية ومنظّمة.") },
    H("Resistance: causes, forms, answers", "Résistance : causes, formes, réponses", "المقاومة: أسباب، أشكال، أجوبة"),
    { t: "table", head: [L("Level", "Niveau", "المستوى"), L("Typical causes", "Causes typiques", "أسباب"), L("Answer", "Réponse", "الجواب")], rows: [
      [L("Individual", "Individuelle", "فردية"), L("fear of the unknown, loss of skills or status, habits", "peur de l'inconnu, perte de compétences ou de statut, habitudes", "خوف، خسارة، عادات"), L("listen, inform, train, reassure", "écouter, informer, former, rassurer", "نسمعو، نعلمو، نكوّنو")],
      [L("Collective / organisational", "Collective / organisationnelle", "جماعية"), L("group norms, culture, power games, workload", "normes du groupe, culture, jeux de pouvoir, charge de travail", "ثقافة، سلطة"), L("involve, relays, negotiate, adapt the organisation", "impliquer, relais, négocier, adapter l'organisation", "نشاركو، نواقل")],
      [L("Managerial", "Managériale", "إدارية"), L("middle managers not convinced or overloaded", "managers intermédiaires non convaincus ou surchargés", "الإطارات الوسطى <bdi dir=\"ltr\">(managers intermédiaires)</bdi>"), L("train and equip them as relays", "les former et les outiller comme relais", "نكوّنوهم نواقل")]
    ], caption: L("Resistance is normal, predictable and useful: it shows where to act.", "La résistance est normale, prévisible et utile : elle montre où agir.", "المقاومة عادية ومفيدة.") },
    { t: "table", head: [L("Stakeholder (attitude, influence)", "Acteur (attitude, influence)", "الفاعل <bdi dir=\"ltr\">(Acteur)</bdi>"), L("Strategy", "Stratégie", "الاستراتيجية <bdi dir=\"ltr\">(Stratégie)</bdi>")], rows: [
      [L("favourable, strong influence", "favorable, forte influence", "معاه وقوي"), L("ally: make him a sponsor or relay", "allié : en faire un sponsor ou un relais", "حليف <bdi dir=\"ltr\">(allié)</bdi>")],
      [L("hostile, strong influence", "hostile, forte influence", "ضدّ وقوي"), L("meet, listen, negotiate, involve", "rencontrer, écouter, négocier, impliquer", "نقابلو ونتفاوضو")],
      [L("neutral, strong influence", "neutre, forte influence", "محايد وقوي"), L("priority target: convince, turn into relay", "cible prioritaire : convaincre, en faire un relais", "أولوية")],
      [L("weak influence", "faible influence", "تأثير ضعيف"), L("inform regularly, watch", "informer régulièrement, surveiller", "نعلمو")]
    ] },
    H("CREER and the four phases", "CREER et les quatre phases", "CREER والأربعة مراحل"),
    { t: "table", head: [STEP, CONTENT], rows: [
      [F("Cadrer"), F("Réunir les informations pour que l'objectif du demandeur soit clairement défini.")],
      [F("Représenter"), F("Modéliser les acteurs et leur position vis-à-vis de l'objectif (synchronique = photo ; diachronique = processus).")],
      [F("Élaborer"), F("Une stratégie (évolutive ou de rupture) pour mettre les acteurs en mouvement.")],
      [F("Engager"), F("La première action : choisir les acteurs, organiser, prévoir la régulation, dispositif d'information, lancer au bon moment.")],
      [F("Réguler (transversal)"), F("Par anticipation, en temps réel, en temps différé.")]
    ], caption: F("Phases de tout projet : 1 diagnostic, 2 stratégie, 3 pilotage, 4 célébration et ancrage.") },
    H("Rupture and evolutionary principles", "Principes de rupture et évolutifs", "مبادئ القطيعة والتطوّر"),
    { t: "table", head: [L("Rupture principle", "Principe de rupture", "مبدأ القطيعة <bdi dir=\"ltr\">(Principe de rupture)</bdi>"), L("When", "Quand", "وقتاش")], rows: [
      [F("Détourner l'attention de la tension"), F("conflits de relation ; demander de changer les relations provoquerait une forte résistance")],
      [F("Influencer par le réseau"), F("le demandeur n'a pas le pouvoir sur les bloqueurs")],
      [F("Déstabiliser le système"), F("les acteurs ne s'adaptent pas et menacent leur propre survie")],
      [F("Modifier le processus relationnel"), F("interactions répétitives incohérentes ; sortir un élément clé")],
      [F("Recadrer le contexte"), F("malaise, lecture négative de la situation")],
      [F("Passer du contenu au processus"), F("échanges bloqués")]
    ] },
    { t: "list", items: [
      F("<b>Évolutif</b> : rendre le système auteur et acteur ; agir localement pour essaimer globalement ; recentrer sur un objectif commun ; autoriser le système à s'autoréguler.")
    ] },
    H("Diagnostic essentials", "L'essentiel du diagnostic", "أساسيات التشخيص"),
    { t: "list", items: [
      F("Harrison (1989) : évaluer l'état actuel avec des modèles des sciences du comportement pour résoudre des problèmes ou accroître l'efficacité."),
      F("« Un diagnostic légitime et donne un sens au changement. »"),
      F("Étapes : contact client, collecte, analyse des causes, solutions et choix. Charpentier (2004) : pré-diagnostic, analyse, approfondissement, synthèse et rédaction."),
      F("Analyser l'interne (ressources), le micro (concurrence, entrants, clients, fournisseurs, substituts, État) et le macro (PESTEL)."),
      F("6 méthodes de collecte : entrevue individuelle, téléphonique, de groupe, observation, analyse documentaire, questionnaire."),
      F("Pièges : le demandeur ne dit pas tout, vision rétrécie, propose d'emblée des solutions, attentes qui varient."),
      F("Biais : questions tendancieuses, multiples, peu claires ; mémoire et désirabilité sociale des répondants.")
    ] },
    { t: "callout", kind: "tip", title: L("Sub-objectives and failure", "Sous-objectifs et échec", "الأهداف الفرعية والفشل"), text: L("The first sub-objective of change management is the people's buy-in; most failures come from neglecting the human side (lack of communication, of involvement, of method), not from the technical solution.", "Le premier sous-objectif de la conduite du changement est l'adhésion des personnes ; la plupart des échecs viennent de la négligence du facteur humain (manque de communication, d'implication, de méthode), pas de la solution technique.", "أوّل هدف فرعي هو انخراط الناس <bdi dir=\"ltr\">(adhésion)</bdi>؛ أغلب الفشل يجي من إهمال الجانب البشري <bdi dir=\"ltr\">(facteur humain)</bdi> موش من الحلّ التقني <bdi dir=\"ltr\">(solution technique)</bdi>.") }
  ];
})();

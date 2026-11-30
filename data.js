// Données détaillées des Piliers (Contenu complet Pilier 1 + Workout A Pilier 2)
const detailedData = {
  pillar1: {
    title: "Pilier 1 : Spirit",
    vision: "Avoir une vraie relation intime avec Dieu, le connaître en profondeur, mettre sa parole en pratique, annoncer sa bonne nouvelle et obtenir mon salut et la vie éternelle.",
    dailyChecklist: [
      { id: "p1_prayin", label: "Prayin' (chaque 1h de 5h à 21h)" },
      { id: "p1_bible", label: "Self daily Bible reading (au moins 2 chapitres/jour)" },
      { id: "p1_teachings", label: "Self daily teachings reading (au moins 1 leçon/jour)" },
      { id: "p1_gospel", label: "Annoncer l'Évangile (au moins 1 personne/jour)" }
    ],
    workInWeek: {
      faradja: "FARADJA : chaque Mardi à 7h00 et Vendredi à 7h00",
      repetition: "RÉPÉTITION : chaque Vendredi à 14h30"
    },
    evaluationCriteria: [
      "Puissance vocale (/5)",
      "Articulation (/5)",
      "Gestion des pauses (/5)",
      "Naturel (/5)",
      "Respect du sens biblique (/5)"
    ],
    weeks: {
      1: {
        theme: "Semaine 1 : Développer la puissance vocale",
        objective: "Avoir une voix présente, stable et agréable.",
        days: {
          1: { drill: "Respiration abdominale", exercise: "Lis Jean 1:1-5 trois fois : doucement, avec une voix projetée, puis avec une intensité naturelle." },
          2: { drill: "Projection vocale", exercise: "Lis Jean 1:1-5 trois fois : doucement, avec une voix projetée, puis avec une intensité naturelle." },
          3: { drill: "Résonance de la voix", exercise: "Lis Jean 1:1-5 trois fois : doucement, avec une voix projetée, puis avec une intensité naturelle." },
          4: { drill: "Contrôle du volume", exercise: "Lis Jean 1:1-5 trois fois : doucement, avec une voix projetée, puis avec une intensité naturelle." },
          5: { drill: "Articulation avec puissance", exercise: "Lis Jean 1:1-5 trois fois : doucement, avec une voix projetée, puis avec une intensité naturelle." },
          6: { drill: "Lecture à différentes intensités", exercise: "Lis Jean 1:1-5 trois fois : doucement, avec une voix projetée, puis avec une intensité naturelle." },
          7: { drill: "Enregistrement et évaluation", exercise: "Lis Jean 1:1-5 trois fois : doucement, avec une voix projetée, puis avec une intensité naturelle + enregistre 2-3 min et note-toi sur 5." }
        },
        links: [
          { name: "🎙️ Projection vocale : exercices pratiques", url: "https://www.youtube.com/results?search_query=exercices+projection+vocale+voix" },
          { name: "🔊 Développer la puissance de sa voix", url: "https://www.youtube.com/results?search_query=comment+avoir+une+voix+puissante+exercices" }
        ]
      },
      2: {
        theme: "Semaine 2 : Maîtriser les pauses et l'intonation",
        objective: "Faire comprendre chaque phrase et attirer l'attention sur les expressions importantes (pauses courtes, pauses longues, intonation descendante, intonation interrogative, changements de rythme).",
        days: {
          8: { drill: "Pauses courtes (séparer les groupes de mots)", exercise: "Prends Psaume 23. Lis-le en marquant les pauses et en donnant une intention à chaque phrase." },
          9: { drill: "Pauses longues (laisser une idée importante pénétrer)", exercise: "Prends Psaume 23. Lis-le en marquant les pauses et en donnant une intention à chaque phrase." },
          10: { drill: "Intonation descendante (terminer une affirmation)", exercise: "Prends Psaume 23. Lis-le en marquant les pauses et en donnant une intention à chaque phrase." },
          11: { drill: "Intonation interrogative (respecter les questions)", exercise: "Prends Psaume 23. Lis-le en marquant les pauses et en donnant une intention à chaque phrase." },
          12: { drill: "Changements de rythme (éviter la monotonie)", exercise: "Prends Psaume 23. Lis-le en marquant les pauses et en donnant une intention à chaque phrase." },
          13: { drill: "Combinaison pauses + intonations", exercise: "Prends Psaume 23. Lis-le en marquant les pauses et en donnant une intention à chaque phrase." },
          14: { drill: "Enregistrement et évaluation", exercise: "Prends Psaume 23 + enregistre 2-3 min et attribue-toi une note sur 5 dans chaque critère." }
        },
        links: [
          { name: "🎭 Maîtriser l'intonation et les pauses à l'oral", url: "https://www.youtube.com/results?search_query=maitriser+intonation+pauses+lecture+orale" }
        ]
      },
      3: {
        theme: "Semaine 3 : Développer le naturel et l'interprétation",
        objective: "Ne pas simplement prononcer les mots, mais respecter l'intention du texte (Récit : événements ; Psaume : profondeur ; Prophétie : solennel ; Enseignement : compréhension).",
        days: {
          15: { drill: "Genre Récit (faire comprendre les événements)", exercise: "Lis Marc 4:35-41 comme un récit, sans exagérer les émotions." },
          16: { drill: "Genre Psaume (transmettre la profondeur du texte)", exercise: "Lis un psaume en respectant sa profondeur + compare avec Marc 4:35-41." },
          17: { drill: "Genre Prophétie (respecter le caractère solennel)", exercise: "Lis un passage prophétique avec solennité sans surjouer." },
          18: { drill: "Genre Enseignement (favoriser la compréhension)", exercise: "Lis un passage d'enseignement avec clarté pédagogique." },
          19: { drill: "Passage d'un genre à l'autre", exercise: "Lis Marc 4:35-41 comme un récit, sans exagérer les émotions, en gardant un naturel constant." },
          20: { drill: "Fluidité et naturel global", exercise: "Lis Marc 4:35-41 comme un récit, sans exagérer les émotions." },
          21: { drill: "Enregistrement et évaluation", exercise: "Lis Marc 4:35-41 + enregistre 2-3 min et note-toi sur 5." }
        },
        links: [
          { name: "📖 Lecture expressive : techniques et exercices", url: "https://www.youtube.com/results?search_query=lecture+expressive+techniques+interpretation" }
        ]
      },
      4: {
        theme: "Semaine 4 : Accompagner un prédicateur comme un professionnel",
        objective: "Repérer rapidement les références bibliques, préparer les passages avant le culte, lire des versets isolés sans perdre le contexte, lire des chapitres sans fatiguer l'assemblée, adapter ton rythme et reprendre naturellement après ses commentaires.",
        days: {
          22: { drill: "Repérer rapidement les références bibliques", exercise: "Choisis une prédication sur YouTube et accompagne le prédicateur en lisant les passages bibliques au moment où il les demande." },
          23: { drill: "Préparer les passages avant le culte", exercise: "Choisis une prédication sur YouTube et accompagne le prédicateur en lisant les passages bibliques au moment où il les demande." },
          24: { drill: "Lire des versets isolés sans perdre le contexte", exercise: "Choisis une prédication sur YouTube et accompagne le prédicateur en lisant les passages bibliques au moment où il les demande." },
          25: { drill: "Lire des chapitres entiers sans fatiguer l'assemblée", exercise: "Choisis une prédication sur YouTube et accompagne le prédicateur en lisant les passages bibliques au moment où il les demande." },
          26: { drill: "Adapter ton rythme à celui du prédicateur", exercise: "Choisis une prédication sur YouTube et accompagne le prédicateur en lisant les passages bibliques au moment où il les demande." },
          27: { drill: "Reprendre naturellement après ses commentaires", exercise: "Choisis une prédication sur YouTube et accompagne le prédicateur en lisant les passages bibliques au moment où il les demande." },
          28: { drill: "Simulation complète d'accompagnement", exercise: "Accompagne une prédication complète sur YouTube et évalue-toi sur 5." },
          29: { drill: "Perfectionnement & régularité", exercise: "Accompagne une prédication sur YouTube en ciblant tes notes < 4/5." },
          30: { drill: "Bilan 30 jours Spirit & Reading", exercise: "Enregistre 2-3 min de lecture, fais ton bilan /5 et valide ton cap." }
        },
        links: [
          { name: "⛪ Prédication sur YouTube (exercice d'accompagnement)", url: "https://www.youtube.com/results?search_query=predication+lecture+biblique+culte" }
        ]
      }
    }
  },
  pillar2: {
    title: "Sport & Poids - Workout A",
    point: "Séance A (Renforcement musculaire / A-B training) : Exécute chaque mouvement avec une forme parfaite, adapté à ton énergie du jour.",
    links: [
      { name: "🏋️‍♂️ 1. Squat (Forme & Technique - Jeff Nippard)", url: "https://www.youtube.com/results?search_query=Squat+proper+form+Jeff+Nippard" },
      { name: "💪 2. Push-up / Pompes (FitnessBlender)", url: "https://www.youtube.com/results?search_query=Push+up+proper+form+FitnessBlender" },
      { name: "🎒 3. Backpack Bent Over Row (Dos avec sac lesté)", url: "https://www.youtube.com/results?search_query=Backpack+bent+over+row+tutorial" },
      { name: "🍑 4. Glute Bridge (Pont fessier)", url: "https://www.youtube.com/results?search_query=Glute+bridge+proper+form" },
      { name: "🧱 5. Forearm Plank (Planche gainage)", url: "https://www.youtube.com/results?search_query=Forearm+plank+proper+form" }
    ]
  }
};

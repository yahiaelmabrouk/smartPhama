/**
 * Pharmacy HR Knowledge Base
 * Contains structured domain knowledge for RAG context retrieval.
 * Each chunk is tagged with keywords for relevance matching.
 */

export interface KnowledgeChunk {
  id: string;
  category: string;
  keywords: string[];
  content: string;
}

export const knowledgeBase: KnowledgeChunk[] = [
  // ── Employee Data ──────────────────────────────────────────
  {
    id: "employees-overview",
    category: "employés",
    keywords: ["employé", "staff", "effectif", "personnel", "équipe", "pharmacien", "préparateur", "assistant", "nombre", "actif"],
    content: `L'équipe de la pharmacie compte 12 employés actifs :
- Dr. Karimi — Pharmacien titulaire (temps plein)
- Dr. Morel — Pharmacien adjoint (temps plein)
- Mme. Benali — Préparatrice en pharmacie (temps plein)
- Mme. Leroy — Préparatrice en pharmacie (temps plein)
- M. Dupont — Assistant en pharmacie (temps plein)
- Et 7 autres employés en rotation.
Actuellement, 2 absences sont en cours (soit -1 par rapport à la semaine précédente).
Un nouvel employé a été ajouté récemment (+1).`,
  },
  {
    id: "employee-dupont",
    category: "employés",
    keywords: ["dupont", "heures", "supplémentaires", "overtime", "alerte", "assistant"],
    content: `M. Dupont — Assistant en pharmacie :
- Heures cette semaine : 42h (limite légale : 44h/semaine)
- Statut : ⚠️ Alerte — proche du seuil légal
- Shifts à risque : Lundi 10h-18h et Vendredi 10h-18h (statut alerte)
- Recommandation : redistribuer les shifts du vendredi pour maintenir sous le seuil légal.`,
  },
  {
    id: "employee-karimi",
    category: "employés",
    keywords: ["karimi", "pharmacien", "titulaire", "docteur"],
    content: `Dr. Karimi — Pharmacien titulaire :
- Shifts : Lundi 8h-16h, Mardi 8h-16h, Jeudi 8h-16h, Samedi 9h-13h
- Statut : ✅ Confirmé sur tous ses shifts
- Rôle : Pharmacien titulaire, assure la responsabilité légale de l'officine.`,
  },
  {
    id: "employee-morel",
    category: "employés",
    keywords: ["morel", "pharmacien", "adjoint", "docteur"],
    content: `Dr. Morel — Pharmacien adjoint :
- Shifts : Mercredi 8h-16h, Vendredi 8h-16h
- Statut : ✅ Confirmé
- Assure le remplacement du pharmacien titulaire sur ses jours de repos.`,
  },
  {
    id: "employee-benali",
    category: "employés",
    keywords: ["benali", "préparatrice", "remplacement", "congé"],
    content: `Mme. Benali — Préparatrice en pharmacie :
- Shifts : Lundi 9h-17h, Mercredi 9h-17h (en attente ⏳), Vendredi 9h-17h, Samedi 9h-13h
- Elle est souvent désignée comme remplaçante pour les demandes de congé.
- Shift du mercredi en statut "pending" (en attente de confirmation).`,
  },
  {
    id: "employee-leroy",
    category: "employés",
    keywords: ["leroy", "préparatrice"],
    content: `Mme. Leroy — Préparatrice en pharmacie :
- Shifts : Mardi 9h-17h, Jeudi 9h-17h
- Statut : ✅ Confirmé sur tous ses shifts.`,
  },

  // ── Schedule / Planning ────────────────────────────────────
  {
    id: "schedule-weekly",
    category: "planning",
    keywords: ["planning", "shift", "horaire", "semaine", "schedule", "qui travaille", "programme"],
    content: `Planning Hebdomadaire — Semaine 09 :

Lundi :
- Dr. Karimi (Pharmacien) 8h-16h ✅
- Mme. Benali (Préparatrice) 9h-17h ✅
- M. Dupont (Assistant) 10h-18h ⚠️

Mardi :
- Dr. Karimi (Pharmacien) 8h-16h ✅
- Mme. Leroy (Préparatrice) 9h-17h ✅

Mercredi :
- Dr. Morel (Pharmacien) 8h-16h ✅
- Mme. Benali (Préparatrice) 9h-17h ⏳ (en attente)
- M. Dupont (Assistant) 14h-20h ✅

Jeudi :
- Dr. Karimi (Pharmacien) 8h-16h ✅
- Mme. Leroy (Préparatrice) 9h-17h ✅

Vendredi :
- Dr. Morel (Pharmacien) 8h-16h ✅
- Mme. Benali (Préparatrice) 9h-17h ✅
- M. Dupont (Assistant) 10h-18h ⚠️

Samedi :
- Dr. Karimi (Pharmacien) 9h-13h ✅
- Mme. Benali (Préparatrice) 9h-13h ✅

Dimanche : Fermé`,
  },
  {
    id: "schedule-saturday",
    category: "planning",
    keywords: ["samedi", "saturday", "weekend", "fin de semaine"],
    content: `Planning Samedi matin (Semaine 09) :
- Dr. Karimi (Pharmacien titulaire) 9h-13h ✅
- Mme. Benali (Préparatrice) 9h-13h ✅
Le minimum réglementaire de 1 pharmacien est respecté.
La pharmacie ferme le dimanche.`,
  },
  {
    id: "schedule-shifts-total",
    category: "planning",
    keywords: ["shifts", "total", "nombre", "cette semaine"],
    content: `Total des shifts cette semaine (Semaine 09) : 42 shifts planifiés.
Pas de changement par rapport à la semaine précédente.`,
  },

  // ── Workload / Charge de travail ───────────────────────────
  {
    id: "workload-weekly",
    category: "charge",
    keywords: ["charge", "travail", "workload", "surcharge", "overload", "prévision", "capacité"],
    content: `Charge de Travail — Prévision Hebdomadaire (Semaine 09) :

- Lundi : 95% (3 employés) 🔴 CRITIQUE — dépasse l'optimal de 70%
- Mardi : 52% (2 employés) ✅ Normal — sous l'optimal
- Mercredi : 74% (3 employés) 🟡 Légèrement au-dessus de l'optimal
- Jeudi : 68% (2 employés) ✅ Normal
- Vendredi : 88% (3 employés) 🟡 Élevé
- Samedi : 60% (2 employés) ✅ Normal
- Dimanche : Fermé

Charge moyenne globale : 78% (+5% par rapport à la semaine précédente).
Seuil optimal : 70%.`,
  },
  {
    id: "workload-critical-monday",
    category: "charge",
    keywords: ["lundi", "monday", "critique", "surcharge", "alerte", "35%"],
    content: `Alerte surcharge — Lundi (Semaine 09) :
Charge prévue : 95% (+35% au-dessus de la normale).
Seulement 3 employés planifiés.
Risque de non-conformité si un employé est absent.

Recommandation IA :
- Ajouter 1 pharmacien + 1 préparateur
- Impact : réduction de la charge à 85%, conformité assurée
- Priorité : 🔴 CRITIQUE`,
  },
  {
    id: "workload-optimization-tuesday",
    category: "charge",
    keywords: ["mardi", "tuesday", "optimisation", "formation", "temps creux"],
    content: `Optimisation possible — Mardi (Semaine 09) :
Charge prévue faible : 52% (2 employés).
Possibilité de réduire l'effectif ou placer des formations continues.

Recommandation IA :
- Planifier une formation continue pendant ce creux
- Impact : valorisation du temps creux
- Priorité : ℹ️ Info`,
  },

  // ── Compliance / Conformité ────────────────────────────────
  {
    id: "compliance-overview",
    category: "conformité",
    keywords: ["conformité", "réglementaire", "légal", "compliance", "règle", "norme", "taux"],
    content: `Conformité Réglementaire — Synthèse :
Taux de conformité global : 96% (+2% par rapport à la semaine précédente).

Statut détaillé des règles :
1. ✅ Minimum 1 pharmacien par shift : Tous les shifts conformes
2. ✅ Repos minimum 11h entre shifts : Aucune violation détectée
3. ⚠️ Maximum 44h/semaine par employé : M. Dupont à 42h (proche de la limite)
4. ✅ Pause obligatoire après 6h de travail : Toutes les pauses planifiées
5. ✅ Formation continue obligatoire : Prochaine échéance le 15/04`,
  },
  {
    id: "compliance-pharmacist-rule",
    category: "conformité",
    keywords: ["pharmacien", "minimum", "présence", "obligatoire", "shift", "officine"],
    content: `Règle réglementaire — Présence pharmacien :
Au moins 1 pharmacien diplômé doit être présent durant chaque shift d'ouverture de l'officine.
Statut actuel : ✅ Conforme — tous les shifts ont au moins 1 pharmacien.
Le non-respect de cette règle entraîne la fermeture obligatoire de l'officine.`,
  },
  {
    id: "compliance-rest-rule",
    category: "conformité",
    keywords: ["repos", "rest", "11h", "entre", "shift", "récupération"],
    content: `Règle réglementaire — Temps de repos :
Minimum 11 heures de repos entre deux shifts consécutifs (Code du Travail).
Statut actuel : ✅ Conforme — Aucune violation détectée cette semaine.`,
  },
  {
    id: "compliance-overtime-rule",
    category: "conformité",
    keywords: ["heures", "supplémentaires", "44h", "max", "semaine", "overtime", "durée"],
    content: `Règle réglementaire — Durée maximale de travail :
Maximum légal : 44h par semaine en moyenne sur 12 semaines (Code du Travail).
Maximum absolu : 48h par semaine.
Statut actuel : ⚠️ Attention — M. Dupont est à 42h cette semaine.
Recommandation : redistribuer ses shifts du vendredi.`,
  },
  {
    id: "compliance-break-rule",
    category: "conformité",
    keywords: ["pause", "break", "6h", "obligatoire", "20 minutes"],
    content: `Règle réglementaire — Pauses obligatoires :
Toute période de travail de plus de 6 heures consécutives doit inclure une pause d'au minimum 20 minutes.
Statut actuel : ✅ Conforme — Toutes les pauses sont correctement planifiées.`,
  },
  {
    id: "compliance-training",
    category: "conformité",
    keywords: ["formation", "continue", "DPC", "obligatoire", "training"],
    content: `Règle réglementaire — Formation continue (DPC) :
Les pharmaciens et préparateurs doivent suivre un programme de Développement Professionnel Continu (DPC).
Prochaine échéance : 15 avril 2026.
Statut actuel : ✅ Conforme — Formations planifiées.`,
  },

  // ── Leave / Congés ─────────────────────────────────────────
  {
    id: "leave-process",
    category: "congés",
    keywords: ["congé", "off", "absence", "jour", "vacances", "leave", "demande", "repos"],
    content: `Procédure de demande de congé :
1. L'employé soumet sa demande via le système ou le chatbot
2. Le système vérifie automatiquement :
   - Que le minimum de personnel est respecté (1 pharmacien + 1 préparateur par shift)
   - Qu'un remplaçant est disponible
   - Que les règles de conformité restent respectées
3. Si conforme, la demande est transmise au manager pour validation
4. Le manager approuve ou refuse

Actuellement, 2 absences sont en cours.
Mme. Benali est souvent désignée comme remplaçante.
Le minimum réglementaire de 2 pharmaciens n'est pas requis — 1 pharmacien suffit par shift.`,
  },

  // ── AI Recommendations ─────────────────────────────────────
  {
    id: "recommendations-summary",
    category: "recommandations",
    keywords: ["recommandation", "IA", "suggestion", "action", "décision", "amélioration"],
    content: `Recommandations IA actives (Semaine 09) :

1. 🔴 CRITIQUE — Surcharge Lundi :
   - Problème : Charge à 95%, risque de non-conformité
   - Action : Ajouter 1 pharmacien + 1 préparateur
   - Impact : Réduction charge à 85%, conformité assurée

2. 🟡 AVERTISSEMENT — Heures supp. M. Dupont :
   - Problème : 42h/semaine, limite à 44h, risque vendredi
   - Action : Redistribuer les shifts de vendredi
   - Impact : Maintien sous le seuil légal

3. ℹ️ INFO — Optimisation Mardi :
   - Problème : Charge faible à 52%
   - Action : Planifier formation continue
   - Impact : Valorisation du temps creux

Budget supplémentaire estimé pour le renfort intérimaire : 480€.
1 alerte nouvelle cette semaine.`,
  },

  // ── KPIs ───────────────────────────────────────────────────
  {
    id: "kpi-summary",
    category: "KPI",
    keywords: ["KPI", "indicateur", "tableau de bord", "dashboard", "résumé", "synthèse", "bilan"],
    content: `Indicateurs clés (KPIs) — Semaine 09 :
- Employés actifs : 12 (+1)
- Shifts cette semaine : 42 (stable)
- Absences en cours : 2 (-1)
- Taux de conformité : 96% (+2%)
- Charge moyenne : 78% (+5%)
- Alertes : 1 (nouvelle)
Tendance générale : amélioration de la conformité, mais charge en hausse.`,
  },

  // ── Pharmacy general info ──────────────────────────────────
  {
    id: "pharmacy-info",
    category: "général",
    keywords: ["pharmacie", "officine", "ouverture", "fermeture", "horaire", "adresse"],
    content: `Informations générales de la pharmacie :
- Horaires d'ouverture : Lundi à Vendredi 8h-20h, Samedi 9h-13h
- Fermé le dimanche
- Semaine en cours : Semaine 09
- Le système PharmaBot assiste la gestion RH avec planification, conformité, et analyse de charge.`,
  },
];

/**
 * Simple keyword-based retrieval: scores each chunk by how many
 * of the user's words match the chunk's keywords + content.
 * Returns the top-k most relevant chunks.
 */
export function retrieveRelevantChunks(
  query: string,
  topK: number = 5
): KnowledgeChunk[] {
  const queryWords = query
    .toLowerCase()
    .replace(/[^\w\sàâäéèêëïîôùûüÿçœæ]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 2);

  const scored = knowledgeBase.map((chunk) => {
    let score = 0;
    const lowerContent = chunk.content.toLowerCase();
    const lowerKeywords = chunk.keywords.map((k) => k.toLowerCase());

    for (const word of queryWords) {
      // Keyword match (high weight)
      for (const kw of lowerKeywords) {
        if (kw.includes(word) || word.includes(kw)) {
          score += 3;
        }
      }
      // Content match (lower weight)
      if (lowerContent.includes(word)) {
        score += 1;
      }
    }

    return { chunk, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((s) => s.chunk);
}

import { retrieveRelevantChunks, knowledgeBase, type KnowledgeChunk } from "./knowledgeBase";

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

// ─── Entity extraction ────────────────────────────────────────────────────────

const DAY_FR: Record<string, string> = {
  lundi: "Lundi",
  mardi: "Mardi",
  mercredi: "Mercredi",
  jeudi: "Jeudi",
  vendredi: "Vendredi",
  samedi: "Samedi",
  dimanche: "Dimanche",
};

const EMPLOYEE_MAP: Record<string, string> = {
  karimi: "Dr. Karimi",
  morel: "Dr. Morel",
  benali: "Mme. Benali",
  leroy: "Mme. Leroy",
  dupont: "M. Dupont",
};

function extractDay(q: string): string | null {
  for (const key of Object.keys(DAY_FR)) {
    if (new RegExp(`\\b${key}\\b`, "i").test(q)) return key;
  }
  return null;
}

function extractEmployee(q: string): string | null {
  for (const key of Object.keys(EMPLOYEE_MAP)) {
    if (q.toLowerCase().includes(key)) return key;
  }
  return null;
}

// ─── Intent detection (scoring-based, no first-match) ────────────────────────

type Intent =
  | "greeting"
  | "help"
  | "schedule"
  | "employee"
  | "compliance"
  | "workload"
  | "absence"
  | "leave"
  | "overtime"
  | "kpi"
  | "pharmacy_info"
  | "recommendation"
  | "unknown";

// Each intent has a weight so that more specific intents beat general ones when
// the same number of patterns match.
const INTENT_PATTERNS: { intent: Intent; weight: number; patterns: RegExp[] }[] = [
  {
    intent: "greeting",
    weight: 10,
    patterns: [/\bbonjour\b/i, /\bsalut\b/i, /\bhello\b/i, /\bbonsoir\b/i, /\bcoucou\b/i],
  },
  {
    intent: "help",
    weight: 10,
    patterns: [
      /\baide\b/i,
      /\bque (peux|peut)-tu\b/i,
      /\bque sais-tu\b/i,
      /\bfonctionnalit/i,
      /\bquoi faire\b/i,
    ],
  },
  // overtime before workload — more specific (mentions hours/thresholds explicitly)
  {
    intent: "overtime",
    weight: 9,
    patterns: [
      /\bheure(s)? supp/i,
      /\bovertime\b/i,
      /\bdépasse(ment)?\b/i,
      /\b44\s*h\b/i,
      /\b48\s*h\b/i,
      /\bseuil (légal|d'heures)\b/i,
      /\bheure(s)? de travail\b/i,
    ],
  },
  // compliance before workload — "taux de conformité" must NOT trigger workload
  {
    intent: "compliance",
    weight: 9,
    patterns: [
      /\bconformit[eé]\b/i,
      /\bréglementaire\b/i,
      /\bcode du travail\b/i,
      /\blégal(e|ité)?\b/i,
      /\bnorme(s)?\b/i,
      /\bcomplian/i,
      /\bobligat/i,
      /\brègle(ment)?\b/i,
      /\bpause(s)? obligatoire\b/i,
      /\brepos (minimum|obligatoire)\b/i,
      /\b11\s*h\b/i,
    ],
  },
  {
    intent: "recommendation",
    weight: 9,
    patterns: [
      /\brecommand/i,
      /\bsuggestion\b/i,
      /\bque faire\b/i,
      /\baction à prendre\b/i,
      /\baméliorer\b/i,
      /\boptimis/i,
      /\bdécision\b/i,
    ],
  },
  {
    intent: "kpi",
    weight: 8,
    patterns: [
      /\bkpi\b/i,
      /\bindicateur(s)?\b/i,
      /\btableau de bord\b/i,
      /\bdashboard\b/i,
      /\bbilan\b/i,
      /\bsynthèse\b/i,
      /\bstatistique(s)?\b/i,
    ],
  },
  {
    intent: "absence",
    weight: 8,
    patterns: [
      /\babsence(s)?\b/i,
      /\babsent(e?s)?\b/i,
      /\bmanque de personnel\b/i,
    ],
  },
  // "demande de congé" — not just "demande" alone (too broad)
  {
    intent: "leave",
    weight: 8,
    patterns: [
      /\bcongé(s)?\b/i,
      /\bvacance(s)?\b/i,
      /\bdemande de congé\b/i,
      /\bprendre un (jour|jour de repos)\b/i,
      /\bleave\b/i,
      /\bjour de repos\b/i,
    ],
  },
  {
    intent: "workload",
    weight: 7,
    patterns: [
      /\bcharge de travail\b/i,
      /\bworkload\b/i,
      /\bsurcharge\b/i,
      /\boverload\b/i,
      /\btaux d'occup/i,
      /\boccupation\b/i,
      /\bprévision (de )?charge\b/i,
    ],
  },
  // schedule — avoid broad terms like "horaire" alone (clashes with pharmacy hours)
  {
    intent: "schedule",
    weight: 7,
    patterns: [
      /\bplanning\b/i,
      /\bshift(s)?\b/i,
      /\bqui travaille\b/i,
      /\bqui est (de service|présent)\b/i,
      /\bschedule\b/i,
      /\bprogramme de travail\b/i,
    ],
  },
  {
    intent: "employee",
    weight: 6,
    patterns: [
      /\bemployé(s)?\b/i,
      /\bpersonnel\b/i,
      /\béquipe\b/i,
      /\beffectif\b/i,
      /\bpharmacien(s)?\b/i,
      /\bpréparateur(s|trice)?\b/i,
      /\bkarimi\b/i,
      /\bmorel\b/i,
      /\bbenali\b/i,
      /\bleroy\b/i,
      /\bdupont\b/i,
    ],
  },
  {
    intent: "pharmacy_info",
    weight: 6,
    patterns: [
      /\bhoraires d'ouverture\b/i,
      /\bheures d'ouverture\b/i,
      /\bouverture\b/i,
      /\bfermé(e)?\b/i,
      /\bfermeture\b/i,
      /\badresse\b/i,
      /\bcontact\b/i,
      /\binfos? (générale|pharmacie)\b/i,
    ],
  },
];

/** Returns the intent with the highest weighted pattern hit-count. */
function detectIntent(query: string): Intent {
  const scores = new Map<Intent, number>();

  for (const { intent, weight, patterns } of INTENT_PATTERNS) {
    const hits = patterns.filter((p) => p.test(query)).length;
    if (hits > 0) {
      scores.set(intent, (scores.get(intent) ?? 0) + hits * weight);
    }
  }

  if (scores.size === 0) return "unknown";

  return [...scores.entries()].sort(([, a], [, b]) => b - a)[0][0];
}

// ─── Specific answer builders ─────────────────────────────────────────────────

function buildGreetingResponse(): string {
  return (
    "👋 Bonjour ! Je suis **PharmaBot**, votre assistant RH pour la pharmacie.\n\n" +
    "Je peux vous aider à :\n" +
    "• 📅 Consulter le planning et les shifts\n" +
    "• 👥 Obtenir des informations sur les employés\n" +
    "• ⚠️ Vérifier les alertes heures supplémentaires\n" +
    "• ✅ Contrôler la conformité réglementaire\n" +
    "• 📊 Analyser la charge de travail\n" +
    "• 📝 Gérer les congés et absences\n" +
    "• 💡 Consulter les recommandations IA\n\n" +
    "Comment puis-je vous aider ?"
  );
}

function buildHelpResponse(): string {
  return (
    "🤖 **Voici ce que je peux faire pour vous :**\n\n" +
    "**📅 Planning**\n" +
    "• *Qui travaille lundi ?* — planning d'un jour précis\n" +
    "• *Planning de la semaine* — vue complète\n\n" +
    "**👥 Employés**\n" +
    "• *Informations sur M. Dupont* — profil individuel\n" +
    "• *Liste de l'équipe* — tous les employés\n\n" +
    "**⚠️ Heures & Conformité**\n" +
    "• *Heures supplémentaires* — alertes de dépassement\n" +
    "• *Taux de conformité* — statut réglementaire\n\n" +
    "**📊 Charge & KPIs**\n" +
    "• *Charge de travail lundi* — taux par jour\n" +
    "• *KPIs de la semaine* — indicateurs clés\n\n" +
    "**💡 Recommandations IA**\n" +
    "• *Que recommandes-tu ?* — actions prioritaires\n\n" +
    "Posez-moi n'importe quelle question !"
  );
}

/**
 * Extracts and returns only the section of the weekly schedule for the given day.
 */
function buildDayScheduleResponse(dayKey: string): string {
  const dayLabel = DAY_FR[dayKey];

  if (dayKey === "dimanche") {
    return "📅 **Planning Dimanche**\n\n🔒 La pharmacie est **fermée le dimanche**.";
  }

  const weeklyChunk = knowledgeBase.find((c) => c.id === "schedule-weekly");
  if (!weeklyChunk) return buildUnknownResponse();

  const lines = weeklyChunk.content.split("\n");
  // Find the line that starts the day's section (e.g. "Lundi :")
  const startIdx = lines.findIndex((l) => l.trim().startsWith(`${dayLabel} :`));

  if (startIdx === -1) return buildUnknownResponse();

  // Collect lines until the next day header or the end
  const dayLines: string[] = [];
  for (let i = startIdx; i < lines.length; i++) {
    // A new day header looks like "Mardi :", "Mercredi :", etc. — stop when we hit the next one
    if (i !== startIdx && /^[A-ZÀ-Û][a-zà-û]+ :/.test(lines[i].trim())) break;
    dayLines.push(lines[i]);
  }

  // Also pull workload for that day if available
  const workloadChunk = knowledgeBase.find(
    (c) => c.id === `workload-critical-${dayKey}` || c.id === `workload-optimization-${dayKey}`
  );

  let response = `📅 **Planning ${dayLabel} — Semaine 09**\n\n${dayLines.join("\n").trim()}`;

  if (workloadChunk) {
    response += `\n\n---\n\n${workloadChunk.content.trim()}`;
  } else {
    // Pull workload percentage from the weekly workload chunk
    const workloadWeekly = knowledgeBase.find((c) => c.id === "workload-weekly");
    if (workloadWeekly) {
      const wLine = workloadWeekly.content
        .split("\n")
        .find((l) => l.toLowerCase().startsWith(`- ${dayKey}`));
      if (wLine) response += `\n\n📊 **Charge prévue :** ${wLine.replace(/^- /, "")}`;
    }
  }

  return response;
}

/** Returns a focused profile for the given employee key. */
function buildEmployeeResponse(empKey: string): string {
  const label = EMPLOYEE_MAP[empKey];
  const chunk = knowledgeBase.find(
    (c) => c.id === `employee-${empKey}`
  );

  if (!chunk) return buildUnknownResponse();

  return `👤 **${label}**\n\n${chunk.content.trim()}`;
}

/** Returns the active AI recommendations. */
function buildRecommendationResponse(): string {
  const chunk = knowledgeBase.find((c) => c.id === "recommendations-summary");
  if (!chunk) return buildUnknownResponse();
  return (
    `💡 **Recommandations IA — Semaine 09**\n\n${chunk.content.trim()}\n\n` +
    "🔄 Ces recommandations sont générées automatiquement à partir des données RH de la semaine."
  );
}

// ─── Generic context response (fallback) ─────────────────────────────────────

function buildContextResponse(chunks: KnowledgeChunk[], intent: Intent): string {
  if (chunks.length === 0) return buildUnknownResponse();

  const header: Partial<Record<Intent, string>> = {
    schedule: "📅 **Planning & Shifts**",
    employee: "👥 **Informations Employés**",
    compliance: "✅ **Conformité Réglementaire**",
    workload: "📊 **Charge de Travail**",
    absence: "📋 **Absences**",
    leave: "📝 **Congés & Procédure**",
    overtime: "⚠️ **Heures Supplémentaires**",
    kpi: "📊 **Indicateurs Clés (KPIs)**",
    pharmacy_info: "🏥 **Informations Pharmacie**",
    recommendation: "💡 **Recommandations IA**",
    unknown: "📋 **Informations disponibles**",
  };

  const title = header[intent] ?? "📋 **Informations disponibles**";

  // Use only the top 2 most relevant chunks to avoid information overload
  const selected = chunks.slice(0, 2);
  const body = selected.map((c) => c.content.trim()).join("\n\n---\n\n");

  const footer = buildIntentFooter(intent, chunks);
  return `${title}\n\n${body}${footer ? "\n\n" + footer : ""}`;
}

function buildIntentFooter(intent: Intent, chunks: KnowledgeChunk[]): string {
  switch (intent) {
    case "overtime": {
      const hasAlert = chunks.some(
        (c) => c.content.includes("⚠️") || c.content.toLowerCase().includes("alerte")
      );
      return hasAlert
        ? "💡 **Action recommandée :** Redistribuez les shifts de M. Dupont (vendredi) pour rester sous le seuil légal de 44h/semaine."
        : "✅ Aucun dépassement détecté cette semaine.";
    }
    case "compliance":
      return "📌 Basé sur le **Code du Travail** et le **Code de la Santé Publique** français.";
    case "schedule":
      return "💡 Pour modifier le planning, utilisez la vue **Planning** dans le menu latéral.";
    case "leave":
    case "absence":
      return "💡 Mme. Benali est disponible en tant que remplaçante habituelle.";
    case "kpi":
      return "📈 Données en cours — Semaine 09.";
    case "workload":
      return "💡 Seuil optimal fixé à **70%**. Au-delà, un renfort est recommandé.";
    default:
      return "";
  }
}

function buildUnknownResponse(): string {
  return (
    "🤔 Je n'ai pas trouvé d'information précise pour votre demande.\n\n" +
    "**Essayez par exemple :**\n" +
    "• *Qui travaille lundi ?*\n" +
    "• *Informations sur M. Dupont*\n" +
    "• *Heures supplémentaires*\n" +
    "• *Taux de conformité*\n" +
    "• *Charge de travail cette semaine*\n" +
    "• *Recommandations IA*\n" +
    "• *KPIs de la semaine*\n\n" +
    "💬 Reformulez votre question en utilisant ces thèmes."
  );
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Local RAG pipeline (no external API):
 * 1. Checks for specific entity queries (day, employee) → dedicated focused answer
 * 2. Scores all intents against the query → picks the winner
 * 3. Retrieves relevant KB chunks and builds a structured French response
 */
export async function chatWithRAG(
  userMessage: string,
  _conversationHistory: ChatMessage[]
): Promise<string> {
  // Natural typing delay
  await new Promise((resolve) => setTimeout(resolve, 250 + Math.random() * 350));

  const q = userMessage;

  // ── 1. Hard-coded quick intents (unambiguous) ─────────────────────────────
  if (/\b(bonjour|salut|hello|bonsoir|coucou)\b/i.test(q)) {
    return buildGreetingResponse();
  }
  if (/\b(aide-moi|que (peux|peut)-tu|que sais-tu|fonctionnalit|quoi faire)\b/i.test(q)) {
    return buildHelpResponse();
  }
  if (/\b(recommand|suggestion|que faire|optimis|améliorer|décision)\b/i.test(q)) {
    return buildRecommendationResponse();
  }

  // ── 2. Specific day schedule query ───────────────────────────────────────
  const day = extractDay(q);
  if (
    day &&
    /\b(qui travaille|planning|shift|présent|service|programme|horaire(s)? de travail)\b/i.test(q)
  ) {
    return buildDayScheduleResponse(day);
  }

  // ── 3. Specific employee query ────────────────────────────────────────────
  const emp = extractEmployee(q);
  if (emp) {
    return buildEmployeeResponse(emp);
  }

  // ── 4. Intent routing ────────────────────────────────────────────────────
  const intent = detectIntent(q);

  if (intent === "greeting") return buildGreetingResponse();
  if (intent === "help") return buildHelpResponse();
  if (intent === "recommendation") return buildRecommendationResponse();

  // Day-only mention without explicit "qui travaille" → still show day schedule
  if (intent === "schedule" && day) {
    return buildDayScheduleResponse(day);
  }

  const chunks = retrieveRelevantChunks(q, 4);
  if (chunks.length === 0 && intent === "unknown") {
    return buildUnknownResponse();
  }

  return buildContextResponse(chunks, intent);
}

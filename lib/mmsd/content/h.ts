import type { Activity, Level, QuizQuestion } from "../types";

/** Question de quiz sans identifiant (attribué par le constructeur de journée). */
export type Q = Omit<QuizQuestion, "id">;

interface Common {
  title: string;
  level: Level;
  min: number;
  objective: string;
}

/**
 * Mélange les options d'une question de façon déterministe (selon son identifiant),
 * pour que la bonne réponse ne soit pas toujours à la même position.
 */
function shuffled(x: Q, id: string): QuizQuestion {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619) >>> 0;
  const order = x.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
    const j = h % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...x, id, options: order.map((i) => x.options[i]), answer: order.indexOf(x.answer) };
}

/**
 * Constructeur d'activités pour une journée : attribue les identifiants stables
 * ("m3-s2-j1-a1", "m3-s2-j1-q1"…) et les champs communs (module, semaine, jour).
 */
export function day(moduleId: string, week: number, dayNo: number) {
  const prefix = `${moduleId}-s${week}-j${dayNo}`;
  const out: Activity[] = [];
  let q = 0;
  const base = (c: Common) => ({
    id: `${prefix}-a${out.length + 1}`,
    moduleId,
    week,
    day: dayNo,
    title: c.title,
    level: c.level,
    durationMin: c.min,
    objective: c.objective,
  });
  const api = {
    lesson(c: Common & { content: string; keyPoints: string[] }) {
      out.push({ ...base(c), kind: "lecon", content: c.content, keyPoints: c.keyPoints });
      return api;
    },
    exercise(c: Common & { kind?: "exercice" | "simulation"; context: string; steps: string[]; deliverable: string; solution: string; tips?: string[] }) {
      out.push({ ...base(c), kind: c.kind ?? "exercice", context: c.context, steps: c.steps, deliverable: c.deliverable, solution: c.solution, tips: c.tips });
      return api;
    },
    quiz(c: Common & { questions: Q[] }) {
      out.push({ ...base(c), kind: "quiz", questions: c.questions.map((x) => shuffled(x, `${prefix}-q${++q}`)) });
      return api;
    },
    cas(c: Common & { content: string; tasks: string[]; href?: string }) {
      out.push({ ...base(c), kind: "cas", content: c.content, tasks: c.tasks, href: c.href });
      return api;
    },
    done: () => out,
  };
  return api;
}

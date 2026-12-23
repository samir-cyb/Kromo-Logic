export const topics: Record<string, { en: string; bn?: string; path?: string }>;
export const limit: number;
export function known(id: unknown): id is string;
export function fixedAnswer(question: string): string | null;
export function matchQuestion(question: string): string;

export function wantsBangla(q: string): boolean;
export function specificTopic(q: string): string | null;

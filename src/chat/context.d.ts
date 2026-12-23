export type ContextTurn = {question:string;topic:string;answer?:string};
export const services: Record<string,string>;
export const schedules: Record<string,string>;
export function cleanHistory(value:unknown):ContextTurn[];
export function brief(turns:ContextTurn[]):{service:string;budget:string;detail:string;intent:boolean};
export function followUp(question:string,turns:ContextTurn[],bn:boolean):{topic:string;answer:string}|null;

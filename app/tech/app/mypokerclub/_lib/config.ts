// Endereços do produto. Trocar APP_URL quando app.mypokerclub.app estiver ligado.
export const APP_URL = "https://pokerclub-app.vercel.app";
export const CONTATO = "contato@mypokerclub.app";
export const BASE = "/tech/app/mypokerclub";
export const DAMA_URL = "/tech/app";

// Os textos existem em pt, es e en; no site da DAMA só o pt é publicado.
export const IDIOMAS = ["pt", "es", "en"] as const;
export type Idioma = (typeof IDIOMAS)[number];

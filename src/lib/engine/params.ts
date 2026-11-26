/** Paramètres 2026-2027, lus une seule fois dans `data/params-2026.json` (RECETTE §4). */
import raw from '../../data/params-2026.json';
export const P = raw;
export type Params = typeof raw;
export type SourceKey = keyof typeof raw.sources;

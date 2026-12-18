import { en } from './en';
import { es } from './es';
import type { Dictionary, Lang } from './types';

export const dictionaries: Record<Lang, Dictionary> = { en, es };
export type { Dictionary, Lang };

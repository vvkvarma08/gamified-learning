import { z } from 'zod';

export const GameType3DSchema = z.enum([
  'projectile',
  'projectile-trajectory',
  'number-escape',
  'body-explorer',
  'human-body-explorer',
  'space-mission',
  'word-detective',
  'story-adventure',
  'civilization-builder',
  'world-explorer',
  'coding-robot',
  'circuit-master',
  // Backwards compatibility during migration
  'match-pairs',
  'memory-flip',
  'sort-bins',
  'order-it',
  'letter-builder',
  'balance-scale',
  'label-picture',
  'true-false-runner',
  'mystery-detective',
  'sentence-maker',
  'block-puzzle',
]);

export type GameType = z.infer<typeof GameType3DSchema>;

export const LocalizedTextSchema = z.object({
  en: z.string(),
  te: z.string().optional().default(''),
});
export type LocalizedText = z.infer<typeof LocalizedTextSchema>;

export const GameLevelSchema = z.object({
  level: z.enum(['easy', 'medium', 'hard']),
  title: LocalizedTextSchema.optional(),
  instructions: LocalizedTextSchema.optional(),
  hint: LocalizedTextSchema,
  data: z.record(z.any()), // Specific 3D level configuration
});
export type GameLevel = z.infer<typeof GameLevelSchema>;

export const GameDataSchema = z.object({
  moduleId: z.string(),
  gameType: GameType3DSchema,
  title: LocalizedTextSchema,
  instructions: LocalizedTextSchema,
  hint: LocalizedTextSchema,
  levels: z.array(GameLevelSchema).min(1),
  defaultTimerSeconds: z.number().optional().default(180),
});
export type GameData = z.infer<typeof GameDataSchema>;

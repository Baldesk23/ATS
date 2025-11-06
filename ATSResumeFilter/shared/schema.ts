import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Fortnite Game Tables
export const players = pgTable("players", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  username: text("username").notNull(),
  level: integer("level").notNull().default(1),
  experience: integer("experience").notNull().default(0),
  totalExperience: integer("total_experience").notNull().default(0),
  wins: integer("wins").notNull().default(0),
  kills: integer("kills").notNull().default(0),
  gamesPlayed: integer("games_played").notNull().default(0),
  vBucks: integer("v_bucks").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const battlePasses = pgTable("battle_passes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  playerId: varchar("player_id").notNull().references(() => players.id),
  season: integer("season").notNull().default(1),
  tier: integer("tier").notNull().default(1),
  experience: integer("experience").notNull().default(0),
  isPremium: boolean("is_premium").notNull().default(false),
  unlockedRewards: jsonb("unlocked_rewards").notNull().default([]),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const gameStats = pgTable("game_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  playerId: varchar("player_id").notNull().references(() => players.id),
  experienceGained: integer("experience_gained").notNull().default(0),
  kills: integer("kills").notNull().default(0),
  chestsOpened: integer("chests_opened").notNull().default(0),
  survived: integer("survived").notNull().default(0),
  placement: integer("placement").notNull().default(100),
  isWin: boolean("is_win").notNull().default(false),
  playedAt: timestamp("played_at").notNull().defaultNow(),
});

export const insertPlayerSchema = createInsertSchema(players);
export const insertBattlePassSchema = createInsertSchema(battlePasses);
export const insertGameStatsSchema = createInsertSchema(gameStats);

export type Player = typeof players.$inferSelect;
export type InsertPlayer = z.infer<typeof insertPlayerSchema>;
export type BattlePass = typeof battlePasses.$inferSelect;
export type InsertBattlePass = z.infer<typeof insertBattlePassSchema>;
export type GameStats = typeof gameStats.$inferSelect;
export type InsertGameStats = z.infer<typeof insertGameStatsSchema>;

import { pgTable, pgEnum, uuid, text, timestamp, integer, bigint, index } from "drizzle-orm/pg-core";
import { user } from "./auth-schema";

export const authType = pgEnum("auth_type", ["online", "offline"]);

export const minecraftAccount = pgTable("minecraft_account", {
    uuid: uuid().primaryKey(),
    userId: text().notNull().unique()
        .references(() => user.id, { onDelete: "cascade" }),
    username: text().notNull(),
    authType: authType().notNull().default("online"),
    linkedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    lastSeenAt: timestamp({ withTimezone: true })
});

export const linkCode = pgTable("link_code", {
    id: uuid().primaryKey().defaultRandom(),
    userId: text().notNull()
        .references(() => user.id, { onDelete: "cascade" }),
    codeHash: text().notNull(),
    expiresAt: timestamp({ withTimezone: true }).notNull(),
    usedAt: timestamp({ withTimezone: true }),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
}, (t) => [
    index("link_code_hash_ix").on(t.codeHash),
    index("link_code_profile_ix").on(t.userId)
]);

export const playSession = pgTable("play_session", {
    id: uuid().primaryKey().defaultRandom(),
    minecraftUuid: uuid().notNull()
        .references(() => minecraftAccount.uuid, { onDelete: "cascade" }),
    startedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    endedAt: timestamp({ withTimezone: true }),
}, (t) => [
    index("play_session_player_ix").on(t.minecraftUuid)
]);

export const playerStats = pgTable("player_stats", {
    minecraftUuid: uuid().primaryKey()
        .references(() => minecraftAccount.uuid, { onDelete: "cascade" }),
    playtimeSeconds: bigint({ mode: "number" }).notNull().default(0),
    updatedAt: timestamp({ withTimezone: true }).notNull().defaultNow()
        .$onUpdate(() => new Date())
});

export * from "./auth-schema";
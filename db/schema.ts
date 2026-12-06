import { pgTable, pgEnum, uuid, text, timestamp, integer, bigint, index } from "drizzle-orm/pg-core";
import { userAgent } from "next/server";

export const profileRole = pgEnum("profile_role", ["member", "moderator", "admin"]);
export const profileStatus = pgEnum("profile_status", ["active", "banned"]);
export const authType = pgEnum("auth_type", ["online", "offline"]);

const timestamps = {
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp({ withTimezone: true }).notNull().defaultNow()
        .$onUpdate(() => new Date()),
}

export const profile = pgTable("profile", {
    id: uuid().primaryKey().defaultRandom(),
    displayName: text().notNull(),
    avatarUrl: text(),
    role: profileRole().notNull().default("member"),
    status: profileStatus().notNull().default("active"),
    ...timestamps,
});

export const discordAccount = pgTable("discord_account", {
    discordId: text().primaryKey(),
    profileId: uuid().notNull().unique()
        .references(() => profile.id, { onDelete: "cascade" }),
    username: text().notNull(),
    globalName: text(),
    ...timestamps,
});

export const minecraftAccount = pgTable("minecraft_account", {
    uuid: uuid().primaryKey(),
    profileId: uuid().notNull().unique()
        .references(() => profile.id, { onDelete: "cascade" }),
    username: text().notNull(),
    authType: authType().notNull().default("online"),
    linkedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    lastSeenAt: timestamp({ withTimezone: true })
});

export const session = pgTable("session", {
    id: text().primaryKey(),
    profileId: uuid().notNull()
        .references(() => profile.id, { onDelete: "cascade" }),
    expiresAt: timestamp({ withTimezone: true }).notNull(),
    userAgent: text(),
    ip: text(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
}, (t) => [
    index("session_profile_ix").on(t.profileId),
    index("session_expires_ix").on(t.expiresAt)
]);

export const linkCode = pgTable("link_code", {
    id: uuid().primaryKey().defaultRandom(),
    profileId: uuid().notNull()
        .references(() => profile.id, { onDelete: "cascade" }),
    codeHash: text().notNull(),
    expiresAt: timestamp({ withTimezone: true }).notNull(),
    usedAt: timestamp({ withTimezone: true }),
    attempts: integer().notNull().default(0),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
}, (t) => [
    index("link_code_hash_ix").on(t.codeHash),
    index("link_code_profile_ix").on(t.profileId)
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
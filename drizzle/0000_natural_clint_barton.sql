CREATE TYPE "public"."auth_type" AS ENUM('online', 'offline');--> statement-breakpoint
CREATE TYPE "public"."profile_role" AS ENUM('member', 'moderator', 'admin');--> statement-breakpoint
CREATE TYPE "public"."profile_status" AS ENUM('active', 'banned');--> statement-breakpoint
CREATE TABLE "discord_account" (
	"discordId" text PRIMARY KEY NOT NULL,
	"profileId" uuid NOT NULL,
	"username" text NOT NULL,
	"globalName" text,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "discord_account_profileId_unique" UNIQUE("profileId")
);
--> statement-breakpoint
CREATE TABLE "link_code" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"profileId" uuid NOT NULL,
	"codeHash" text NOT NULL,
	"expiresAt" timestamp with time zone NOT NULL,
	"usedAt" timestamp with time zone,
	"attempts" integer DEFAULT 0 NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "minecraft_account" (
	"uuid" uuid PRIMARY KEY NOT NULL,
	"profileId" uuid NOT NULL,
	"username" text NOT NULL,
	"authType" "auth_type" DEFAULT 'online' NOT NULL,
	"linkedAt" timestamp with time zone DEFAULT now() NOT NULL,
	"lastSeenAt" timestamp with time zone,
	CONSTRAINT "minecraft_account_profileId_unique" UNIQUE("profileId")
);
--> statement-breakpoint
CREATE TABLE "play_session" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"minecraftUuid" uuid NOT NULL,
	"startedAt" timestamp with time zone DEFAULT now() NOT NULL,
	"endedAt" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "player_stats" (
	"minecraftUuid" uuid PRIMARY KEY NOT NULL,
	"playtimeSeconds" bigint DEFAULT 0 NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "profile" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"displayName" text NOT NULL,
	"avatarUrl" text,
	"role" "profile_role" DEFAULT 'member' NOT NULL,
	"status" "profile_status" DEFAULT 'active' NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" text PRIMARY KEY NOT NULL,
	"profileId" uuid NOT NULL,
	"expiresAt" timestamp with time zone NOT NULL,
	"userAgent" text,
	"ip" text,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "discord_account" ADD CONSTRAINT "discord_account_profileId_profile_id_fk" FOREIGN KEY ("profileId") REFERENCES "public"."profile"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "link_code" ADD CONSTRAINT "link_code_profileId_profile_id_fk" FOREIGN KEY ("profileId") REFERENCES "public"."profile"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "minecraft_account" ADD CONSTRAINT "minecraft_account_profileId_profile_id_fk" FOREIGN KEY ("profileId") REFERENCES "public"."profile"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "play_session" ADD CONSTRAINT "play_session_minecraftUuid_minecraft_account_uuid_fk" FOREIGN KEY ("minecraftUuid") REFERENCES "public"."minecraft_account"("uuid") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "player_stats" ADD CONSTRAINT "player_stats_minecraftUuid_minecraft_account_uuid_fk" FOREIGN KEY ("minecraftUuid") REFERENCES "public"."minecraft_account"("uuid") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_profileId_profile_id_fk" FOREIGN KEY ("profileId") REFERENCES "public"."profile"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "link_code_hash_ix" ON "link_code" USING btree ("codeHash");--> statement-breakpoint
CREATE INDEX "link_code_profile_ix" ON "link_code" USING btree ("profileId");--> statement-breakpoint
CREATE INDEX "play_session_player_ix" ON "play_session" USING btree ("minecraftUuid");--> statement-breakpoint
CREATE INDEX "session_profile_ix" ON "session" USING btree ("profileId");--> statement-breakpoint
CREATE INDEX "session_expires_ix" ON "session" USING btree ("expiresAt");
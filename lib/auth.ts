import 'server-only';
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import * as schema from "@/db/schema";
import { db } from "@/db";

import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg",
        schema
    }),
    emailAndPassword: {
        enabled: false
    },
    socialProviders: {
        discord: {
            clientId: process.env.DISCORD_CLIENT_ID as string,
            clientSecret: process.env.DISCORD_CLIENT_SECRET as string
        }
    }
});

export const getSession = cache(async () => {
    return auth.api.getSession({ headers: await headers() });
});

export async function requireSession(redirect_uri: string) {
    const session = await getSession();
    if (!session) redirect(redirect_uri);
    return session;
}
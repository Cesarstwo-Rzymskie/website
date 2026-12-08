"use client"
import { authClient } from "@/lib/auth-client";

export default function LoginButton() {
    const onClick = async () => {
        authClient.signIn.social({
            provider: "discord",
            callbackURL: "/"
        })
    }

    return <button className="bg-blue-900 px-4 py-2 rounded-md" onClick={onClick}>Zaloguj się przez Discord</button>
}
"use client"

import { createContext, useContext } from "react";

export type DashboardUser = { id: string, name: string, image: string | null };
const UserContext = createContext<DashboardUser | null>(null);

export function UserProvider({ user, children }: { user: DashboardUser, children: React.ReactNode }) {
    return <UserContext value={user}>{children}</UserContext>
}

export function useUser() {
    const user = useContext(UserContext);
    if (!user) throw new Error("useUser must be used inside UserProvider");
    return user;
}
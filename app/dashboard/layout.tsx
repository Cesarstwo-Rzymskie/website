import type { DashboardUser } from "@/components/UserContext";
import { requireSession } from "@/lib/auth";
import { UserProvider } from "../../components/UserContext";
import { ReactNode, Suspense } from "react";

type ChildrenType = LayoutProps<"/dashboard">;

async function SessionBoundary({ children }: { children: ReactNode }) {
    const session = await requireSession("/");
    const user: DashboardUser = {
        id: session.user.id,
        name: session.user.name,
        image: session.user.image || null
    };

    return (
        <UserProvider user={user}>{children}</UserProvider>
    )
}

export default async function DashboardLayout({ children }: ChildrenType) {
    return (
        <Suspense fallback={<>Loading...</>}>
            <SessionBoundary>{children}</SessionBoundary>
        </Suspense>
    )
}
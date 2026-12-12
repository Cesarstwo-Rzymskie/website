import { DashboardUser, UserProvider } from "@/components/UserContext";
import { requireSession } from "@/lib/auth"
import { Suspense } from "react"

type ChildrenType = LayoutProps<"/me">

async function SessionBoundary({ children }: { children: React.ReactNode }) {
    const sessionData = await requireSession("/");
    const user: DashboardUser = {
        id: sessionData.user.id,
        name: sessionData.user.name,
        image: sessionData.user.image || null
    };

    return <UserProvider user={user}>{children}</UserProvider>
}

export default async function MeLayout({ children }: ChildrenType) {
    return (
        <Suspense fallback={<>Loading...</>}>
            <SessionBoundary>{children}</SessionBoundary>
        </Suspense>
    )
}
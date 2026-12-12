import ProfilePicture from "@/components/ProfilePicture";
import { requireSession } from "@/lib/auth";
import { ReactNode } from "react";

function PlayerDataGridElement(
    { title, className, containerClsName, children }: { title: string, className?: string, containerClsName?: string, children?: ReactNode }
) {
    return (
        <div className={`border border-neutral-600 rounded-md min-h-10 p-2 ${className}`}>
            <div className="w-auto border-b border-neutral-400 p-1">
                <h3 className="text-2xl font-bold">{title}</h3>
            </div>
            <div className={`p-2 sm:p-4 ${containerClsName}`}>
                {children}
            </div>
        </div>
    )
}

function PlayerDataTableRow({ keyval, value }: { keyval: string, value: string }) {
    return (
        <tr className="max-w-full">
            <td className="min-w-1/2 font-bold text-nowrap truncate">{keyval}</td>
            <td className="min-w-1/2 truncate">{value}</td>
        </tr>
    )
}

export default async function Dashboard() {
    const { user, session } = await requireSession("/");
    
    const createDate = new Intl.DateTimeFormat("pl-PL", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Europe/Warsaw"
    }).format(user.createdAt);

    const updateDate = new Intl.DateTimeFormat("pl-PL", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Europe/Warsaw"
    }).format(user.updatedAt);

    return (
        <main className="mx-auto min-w-2/3 max-w-3xl">
            <div className="flex flex-col p-4">
                <h1 className="text-6xl font-bold">Witaj, {user.name}</h1>
                <div className="grid grid-cols-1 2xl:grid-cols-2 grid-flow-row gap-4 p-4">
                    <PlayerDataGridElement title="Twoje Dane" containerClsName="flex flex-col sm:flex-row items-center justify-center">
                        <table className="table-fixed w-full">
                            <tbody>
                                <PlayerDataTableRow keyval="Nick" value={user.name}/>
                                <PlayerDataTableRow keyval="E-mail" value={user.email}/>
                                <PlayerDataTableRow keyval="Data utworzenia" value={createDate}/>
                                <PlayerDataTableRow keyval="Ostatnia aktualizacja" value={updateDate}/>
                            </tbody>
                        </table>
                        <ProfilePicture url={user.image} size={128}/>
                    </PlayerDataGridElement>
                    <PlayerDataGridElement title="Dane gry">
                    </PlayerDataGridElement>
                </div>
            </div>
        </main>
    )
}

export const instant = false;
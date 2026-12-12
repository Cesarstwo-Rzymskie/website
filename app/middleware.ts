import { getSession } from "@/lib/auth";
import { redirect, RedirectType } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";

export default async function middleware(request: NextRequest) {
    const data = await getSession();
    if (!data) return redirect("/", RedirectType.push);
    return NextResponse.next();
}

export const config = {
    matcher: ['/me/*']
}
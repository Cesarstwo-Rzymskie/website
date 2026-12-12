"use client"

import { useState } from "react";
import Image from "next/image";

type ProfilePictureProps = {
    url: string | null | undefined;
    size: number;
}

function Placeholder({ size }: { size: number }) {
    return (
        <div
            style={{ width: size, height: size }}
            className="aspect-square bg-neutral-800 rounded-full animate-pulse"
        />
    )
}

export default function ProfilePicture({ url, size }: ProfilePictureProps) {
    const [failed, setFailed] = useState(false);

    if (!url || failed) {
        return <Placeholder size={size}/>
    }

    return (
        <Image 
            src={`${url}?size=${size}`} alt="Profile Picture" 
            width={size} height={size}
            style={{ width: size, height: size }}
            onError={() => setFailed(true)}
            loading="lazy"
            className="rounded-full aspect-square"
            unoptimized
        />
    )
}
"use client"

import { UserButton } from "@clerk/nextjs"

export function Header() {
    return (
        <header className="flex h-14 items-center justify-end border-b bg-card px-6">
            <UserButton afterSignOutUrl="/" />
        </header>
    )
}

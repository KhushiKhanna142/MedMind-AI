"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Brain, TestTube, Bot, User } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const sidebarItems = [
    {
        title: "Train AI",
        href: "/dashboard/train",
        icon: Brain,
    },
    {
        title: "Create AI Agent",
        href: "/dashboard/create-agent",
        icon: Bot,
    },
    {
        title: "Test AI Agent",
        href: "/dashboard/test-agent",
        icon: TestTube,
    },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <div className="flex h-full w-64 flex-col border-r bg-card">
            <div className="flex h-14 items-center border-b px-6 font-semibold">
                Medimind
            </div>
            <div className="flex-1 overflow-auto py-4">
                <nav className="grid gap-1 px-2">
                    {sidebarItems.map((item, index) => (
                        <Link key={index} href={item.href}>
                            <Button
                                variant={pathname === item.href ? "secondary" : "ghost"}
                                className="w-full justify-start gap-2"
                            >
                                <item.icon className="h-4 w-4" />
                                {item.title}
                            </Button>
                        </Link>
                    ))}
                </nav>
            </div>
            <div className="border-t p-4">
                <Link href="/dashboard/profile">
                    <Button variant="ghost" className="w-full justify-start gap-2">
                        <User className="h-4 w-4" />
                        Profile
                    </Button>
                </Link>
            </div>
        </div>
    )
}

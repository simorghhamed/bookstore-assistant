import React from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/db/client";

import { PrismaSessionRepository } from "@/lib/adapters/PrismaSessionRepository";
import { PrismaUserRepository } from "@/lib/adapters/PrismaUserRepository";
import { GetAuthenticatedUser } from "@/lib/use-cases/GetAuthenticatedUser";



export default async function DashboardLayout({ 
    children 
}: Readonly<{ 
    children: React.ReactNode
}>
) {
    const cookieStorage = await cookies()
    const sessionId = cookieStorage.get("session_id")?.value
    const userRepo = new PrismaUserRepository(prisma)
    const sessionRepo = new PrismaSessionRepository(prisma)
    const usecase = new GetAuthenticatedUser(userRepo, sessionRepo)

    const validateSession = sessionId ? await usecase.execute({sessionId}) : null

    if(!validateSession) {
        redirect("/login")
    }

    return children
}
"use server";

import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";

export async function getMyToken() {
    const myCookies = await cookies(); 
    const tokenFromCookies = myCookies.get("next-auth.session-token")?.value;

    if (!tokenFromCookies) return null;

    const decodedToken = await decode({
        token: tokenFromCookies,
        secret: process.env.NEXTAUTH_SECRET!
    });

    if (!decodedToken) return null;

    return decodedToken.realTokenFromBackEnd ?? null;
}
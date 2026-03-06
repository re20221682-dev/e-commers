import NextAuth from "next-auth";

declare module "next-auth" {
    interface Session {
        realTokenFromBackEnd?: string;
    }

    interface User {
        realTokenFromBackEnd?: string;
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        realTokenFromBackEnd?: string;
    }
}
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const nextAuthConfig: NextAuthOptions = {
    providers: [
        Credentials({
            credentials: {
                email: { placeholder: "Enter your Email" },
                password: { placeholder: "Enter your Password" },
            },


            authorize: async function (credentials) {
                const res = await fetch(
                    `https://ecommerce.routemisr.com/api/v1/auth/signin`,
                    {
                        method: "post",
                        body: JSON.stringify(credentials),
                        headers: {
                            "content-type": "application/json",
                        },
                    },
                );

                const finalData = await res.json();

                console.log("finalData", finalData);
                if (finalData.message == "success") {
                    return {
                        ...finalData.user,
                        realToken: finalData.token,
                    };
                } else {
                    return null;
                }
            },
        }),
    ],

    pages: {
        signIn: "/login",
    },



    callbacks: {
        jwt({ token, user }) {
            if (user) {
                token.realToken = user.realToken;
            }
            return token; // ✅ return token, NOT params
        },

        session({ session, token }) {
            session.user.realToken = token.realToken;
            return session;
        },
    },
    session: {
        maxAge: 60 * 60 * 24,
    },
};
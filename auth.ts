import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import bcrypt from "bcryptjs";
import User from "@/models/User";
import { connectDB } from "@/lib/mongodb";

export const {
    handlers,
    signIn,
    signOut,
    auth,
} = NextAuth({
    secret: "process.env.NEXTAUTH_SECRET",
    providers: [
        GitHub({
            clientId: process.env.GITHUB_ID,
            clientSecret: process.env.GITHUB_SECRET,
        }),
        Credentials({
            name: "Credentials",
            credentials: {
                email: {},
                password: {},
            },
            async authorize(credentials) {
                await connectDB();
                const user = await User.findOne({
                    email: credentials?.email,
                })
                if (!user) {
                    throw new Error("No user found");
                }

                const isMatch = await bcrypt.compare(
                    credentials!.password as string,
                    user.password
                );
                if (!isMatch) {
                    throw new Error("Invalid password");
                }
                return {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    image: user.image
                };
            }
        })
    ],
});
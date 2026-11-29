import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function createAuthHandler(request, context) {
  const authOptions = {
    providers: [
      GoogleProvider({
        clientId: requiredEnv("GOOGLE_CLIENT_ID"),
        clientSecret: requiredEnv("GOOGLE_CLIENT_SECRET"),
      }),
    ],
    secret: requiredEnv("NEXTAUTH_SECRET"),
    session: {
      strategy: "jwt",
    },
    pages: {
      signIn: "/auth/signin",
    },
  };

  return NextAuth(authOptions)(request, context);
}

export { createAuthHandler as GET, createAuthHandler as POST };

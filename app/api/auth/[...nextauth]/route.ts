import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";

// Configure NextAuth with GitHub provider
const handler = NextAuth({
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID || "",
      clientSecret: process.env.GITHUB_SECRET || "",
      // Request permission to access repositories and user data
      authorization: {
        params: {
          scope: "read:user user:email repo",
          prompt: "consent", // Force GitHub to ask for authorization every time
        },
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 60 * 60, // 1 hour instead of 24 hours
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === "development",
  cookies: {
    sessionToken: {
      name: `__Secure-next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: true,
        maxAge: 60 * 60 // 1 hour in seconds
      }
    },
  },
  callbacks: {
    async jwt({ token, account }) {
      // Persist the OAuth access_token to the token right after signin
      if (account) {
        token.accessToken = account.access_token;
      }
      return token;
    },
    async session({ session, token }) {
      // Send access token to client
      session.accessToken = token.accessToken;
      return session;
    },
  },
  pages: {
    signIn: "/",
    error: "/", // Error code passed in query string as ?error=
  },
  logger: {
    error(code, metadata) {
      console.error(`NextAuth Error: ${code}`, metadata);
    },
    warn(code) {
      console.warn(`NextAuth Warning: ${code}`);
    },
    debug(code, metadata) {
      console.debug(`NextAuth Debug: ${code}`, metadata);
    },
  },
});

export { handler as GET, handler as POST }; 
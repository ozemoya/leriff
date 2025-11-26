import NextAuth, { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import clientPromise from "../../../../lib/mongodb";
import bcrypt from "bcrypt";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          console.debug("Authorize: missing credentials", { email: credentials?.email });
          return null;
        }
        const client = await clientPromise;
        const db = client.db();
        const users = db.collection("users");
        const user = await users.findOne({ email: credentials.email });
        if (!user) {
          console.debug("Authorize: user not found", { email: credentials.email });
          return null;
        }
        if (!user.hashedPassword) {
          console.debug("Authorize: user missing hashedPassword", { email: credentials.email, user });
          return null;
        }
        const isValid = await bcrypt.compare(credentials.password, user.hashedPassword);
        if (!isValid) {
          console.debug("Authorize: invalid password", { email: credentials.email });
          return null;
        }
        // NextAuth expects an object with at least an id
        console.debug("Authorize: success", { email: credentials.email, id: user._id });
        return { id: user._id.toString(), email: user.email, name: user.name };
      },
    }),
  ],
  // use JWT sessions so we don't require an adapter/database-backed sessions
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };

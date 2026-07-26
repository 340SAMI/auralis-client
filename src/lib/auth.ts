import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

const MONGO_URI = process.env.MONGO_DB_URI
if (!MONGO_URI) throw new Error("MONGO_DB_URI environment variable is not set");

const client = new MongoClient(MONGO_URI);

const db = client.db("Auralis");

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
    },
    database: mongodbAdapter(db, {
        // Optional: if you don't provide a client, database transactions won't be enabled.
        client
    }),
});
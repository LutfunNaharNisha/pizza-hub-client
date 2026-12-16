import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("studycircling");

export const auth = betterAuth({
	database: mongodbAdapter(db, {
		client,
	}),
	emailAndPassword: {
		enabled: true,
	},
	user: {
		additionalFields: {
			role: {
				type: ["student", "teacher", "admin"],
				required: true,
				input: true,
			},
			premium: {
				type: "boolean",
				required: false,
				defaultValue: false,
				input: false, // security: যাতে কেউ API কল করে নিজেকে premium বানাতে না পারে
			},
		},
	},

	socialProviders: {
		google: {
			clientId: process.env.GOOGLE_CLIENT_ID,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET,
			mapProfileToUser: () => ({ role: "student" }),
		},
	},

	plugins: [jwt()],

	session: {
		cookieCache: {
			enabled: true,
			strategy: "jwt",
			maxAge: 7 * 24 * 60 * 60, // 7 days
		},
	},
});

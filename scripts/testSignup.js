import dotenv from "dotenv";
import { Client, Account, Databases, ID } from "node-appwrite";

dotenv.config();
console.log("ENV:", process.env.APPWRITE_ENDPOINT);
const client = new Client();

client
  .setEndpoint(process.env.APPWRITE_ENDPOINT)
  .setProject(process.env.APPWRITE_PROJECT_ID)
  .setKey(process.env.APPWRITE_API_KEY);

const account = new Account(client);
const databases = new Databases(client);

const DATABASE_ID = "queryhub_db";
const USERS_COLLECTION_ID = "users";

async function test() {
  try {
    const email = `test${Date.now()}@gmail.com`;
    const password = "12345678";
    const name = "Test User";

    const user = await account.create(ID.unique(), email, password, name);

    console.log("Auth user created:", user.$id);

    const dbUser = await databases.createDocument(
      DATABASE_ID,
      USERS_COLLECTION_ID,
      ID.unique(),
      {
        userId: user.$id,
        email,
        name,
      },
    );

    console.log("DB user created:", dbUser.$id);
  } catch (error) {
    console.error(error);
  }
}

test();

import { Client, Databases } from "node-appwrite";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

const client = new Client();

client
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT)
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID)
  .setKey(process.env.APPWRITE_API_KEY);

const databases = new Databases(client);

const DATABASE_ID = "queryhub_db";

async function safeCreateDatabase() {
  try {
    await databases.get(DATABASE_ID);
    console.log("Database already exists");
  } catch {
    await databases.create(DATABASE_ID, "QueryHub Database");
    console.log("Database created");
  }
}

async function safeCreateCollection(id, name) {
  try {
    await databases.getCollection(DATABASE_ID, id);
    console.log(`${id} collection exists`);
  } catch {
    await databases.createCollection(DATABASE_ID, id, name);
    console.log(`${id} collection created`);
  }
}

async function setup() {
  try {
    await safeCreateDatabase();

    await safeCreateCollection("users", "Users");
    await safeCreateCollection("questions", "Questions");
    await safeCreateCollection("answers", "Answers");
    await safeCreateCollection("votes", "Votes");

    // USERS
    await databases.createStringAttribute(
      DATABASE_ID,
      "users",
      "name",
      100,
      true,
    );
    await databases.createStringAttribute(
      DATABASE_ID,
      "users",
      "email",
      100,
      true,
    );
    await databases.createStringAttribute(
      DATABASE_ID,
      "users",
      "avatar",
      255,
      false,
    );

    // QUESTIONS
    await databases.createStringAttribute(
      DATABASE_ID,
      "questions",
      "title",
      255,
      true,
    );
    await databases.createStringAttribute(
      DATABASE_ID,
      "questions",
      "description",
      10000,
      true,
    );
    await databases.createStringAttribute(
      DATABASE_ID,
      "questions",
      "userId",
      50,
      true,
    );

    // FIXED TAGS (array = true, default = null)
    await databases.createStringAttribute(
      DATABASE_ID,
      "questions",
      "tags",
      100,
      false,
      null,
      true,
    );

    // ANSWERS
    await databases.createStringAttribute(
      DATABASE_ID,
      "answers",
      "content",
      10000,
      true,
    );
    await databases.createStringAttribute(
      DATABASE_ID,
      "answers",
      "questionId",
      50,
      true,
    );
    await databases.createStringAttribute(
      DATABASE_ID,
      "answers",
      "userId",
      50,
      true,
    );

    // VOTES
    await databases.createStringAttribute(
      DATABASE_ID,
      "votes",
      "userId",
      50,
      true,
    );
    await databases.createStringAttribute(
      DATABASE_ID,
      "votes",
      "targetId",
      50,
      true,
    );
    await databases.createStringAttribute(
      DATABASE_ID,
      "votes",
      "type",
      10,
      true,
    );

    console.log("Setup completed");
  } catch (error) {
    console.error(error);
  }
}

setup();

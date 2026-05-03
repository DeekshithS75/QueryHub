import client from "@/lib/appwrite";
import { Databases, ID, Permission, Role } from "appwrite";

const databases = new Databases(client);

const DATABASE_ID = "queryhub_db";
const QUESTIONS_COLLECTION_ID = "questions";

export const createQuestion = async ({ title, description, userId, tags }) => {
  const question = await databases.createDocument(
    DATABASE_ID,
    QUESTIONS_COLLECTION_ID,
    ID.unique(),
    {
      title,
      description,
      userId,
      tags,
    },
    [Permission.read(Role.any()), Permission.write(Role.user(userId))],
  );

  return question;
};

export const getQuestions = async () => {
  const response = await databases.listDocuments(
    DATABASE_ID,
    QUESTIONS_COLLECTION_ID,
  );

  return response.documents;
};

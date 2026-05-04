import client from "@/lib/appwrite";
import { Databases, ID, Permission, Role } from "appwrite";

const databases = new Databases(client);

const DATABASE_ID = "queryhub_db";
const QUESTIONS_COLLECTION_ID = "questions";

export const createQuestion = async ({ title, description, userId, tags }) => {
  return await databases.createDocument(
    DATABASE_ID,
    QUESTIONS_COLLECTION_ID,
    ID.unique(),
    {
      title,
      description,
      userId,
      tags,
    },
    [
      Permission.read(Role.any()),
      Permission.update(Role.any()),
      Permission.delete(Role.any()),
    ],
  );
};
export const getQuestions = async () => {
  const response = await databases.listDocuments(
    DATABASE_ID,
    QUESTIONS_COLLECTION_ID,
  );

  return response.documents;
};

export const getQuestionById = async (id) => {
  const response = await databases.getDocument(
    DATABASE_ID,
    QUESTIONS_COLLECTION_ID,
    id,
  );

  return response;
};

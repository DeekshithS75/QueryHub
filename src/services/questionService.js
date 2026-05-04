import client from "@/lib/appwrite";
import { Databases, ID, Permission, Role } from "appwrite";
import { Query } from "appwrite";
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

export const createAnswer = async ({ content, questionId, userId }) => {
  return await databases.createDocument(
    DATABASE_ID,
    "answers",
    ID.unique(),
    {
      content,
      questionId,
      userId,
    },
    [
      Permission.read(Role.any()),
      Permission.update(Role.any()),
      Permission.delete(Role.any()),
    ],
  );
};

export const getAnswersByQuestion = async (questionId) => {
  const response = await databases.listDocuments(DATABASE_ID, "answers", [
    Query.equal("questionId", questionId),
  ]);

  return response.documents;
};

export const vote = async ({ userId, targetId, type }) => {
  const existing = await databases.listDocuments(DATABASE_ID, "votes", [
    Query.equal("userId", userId),
    Query.equal("targetId", targetId),
  ]);

  if (existing.documents.length > 0) {
    const voteDoc = existing.documents[0];

    if (voteDoc.type === type) {
      return "already voted";
    }

    await databases.updateDocument(DATABASE_ID, "votes", voteDoc.$id, { type });

    return "updated vote";
  }

  await databases.createDocument(
    DATABASE_ID,
    "votes",
    ID.unique(),
    {
      userId,
      targetId,
      type,
    },
    [
      Permission.read(Role.any()),
      Permission.update(Role.any()),
      Permission.delete(Role.any()),
    ],
  );

  return "new vote";
};

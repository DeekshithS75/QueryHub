import client from "@/lib/appwrite";
import { Databases, ID, Role, Query } from "appwrite";

const databases = new Databases(client);

const DATABASE_ID = "queryhub_db";
const USERS_COLLECTION_ID = "users";

export const createUserInDB = async ({ userId, email, name }) => {
  const user = await databases.createDocument(
    DATABASE_ID,
    USERS_COLLECTION_ID,
    ID.unique(),
    {
      userId,
      email,
      name,
    }
  );

  return user;
};

export const getUserById = async (userId) => {
  try {
    const response = await databases.listDocuments(
      DATABASE_ID,
      USERS_COLLECTION_ID,
      [Query.equal("userId", userId)]
    );
    if (response.documents.length > 0) {
      return response.documents[0];
    }
  } catch (error) {
    console.error("Error fetching user:", error);
  }
  return null;
};

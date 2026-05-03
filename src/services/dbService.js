import client from "@/lib/appwrite";
import { Databases, ID, Permission, Role } from "appwrite";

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
    },
    [Permission.read(Role.user(userId)), Permission.write(Role.user(userId))],
  );

  return user;
};

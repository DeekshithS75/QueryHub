import { account } from "@/lib/appwriteAuth";
import { ID } from "appwrite";
import { createUserInDB } from "./dbService";
export const signup = async ({ email, password, name }) => {
  const user = await account.create(ID.unique(), email, password, name);
  await account.createEmailPasswordSession(email, password);
  await createUserInDB({
    userId: user.$id,
    email,
    name,
  });
  return user;
};
export const login = async ({ email, password }) => {
  const session = await account.createEmailPasswordSession(email, password);
  return session;
};
export const logout = async () => {
  await account.deleteSession("current");
};

export const getCurrentUser = async () => {
  try {
    const user = await account.get();
    return user;
  } catch {
    return null;
  }
};

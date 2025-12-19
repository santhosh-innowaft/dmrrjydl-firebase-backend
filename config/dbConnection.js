import { firebaseConnection } from './firebaseConnection.js';

export const dbConnection = async () => {
  try {
    await firebaseConnection();
    console.log("Firebase initialized successfully");
  } catch (error) {
    throw new Error(error);
  }
};

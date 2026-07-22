import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

export async function createUserProfile(
  uid: string,
  fullName: string,
  email: string,
  role: "owner" | "driver"
) {
  await setDoc(doc(db, "users", uid), {
    uid,
    fullName,
    email,
    role,
    createdAt: serverTimestamp(),
    profileComplete: false,
  });
}
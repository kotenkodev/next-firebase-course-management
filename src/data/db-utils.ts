import { QueryDocumentSnapshot } from "firebase/firestore";

export const convertSnaps = <T>(snaps: QueryDocumentSnapshot[]): T[] => {
  return snaps.map((snap) => ({ ...snap.data(), id: snap.id }) as T);
};


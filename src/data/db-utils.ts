export const convertSnaps = <T>(snaps: any[]): T[] => {
  return snaps.map((snap) => ({ ...snap.data(), id: snap.id }) as T);
};

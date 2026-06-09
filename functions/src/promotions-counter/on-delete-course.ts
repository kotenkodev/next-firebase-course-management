import {
  FirestoreEvent,
  QueryDocumentSnapshot,
} from "firebase-functions/v2/firestore";
import * as logger from "firebase-functions/logger";
import { FieldValue } from "firebase-admin/firestore";
import { db } from "../init";

type CourseParams = { courseId: string };

export const decreasePromoCounter = async (
  event: FirestoreEvent<QueryDocumentSnapshot | undefined, CourseParams>,
) => {
  const courseId = event.params.courseId;
  const snap = event.data;

  logger.debug(`Running delete course trigger for courseId ${courseId}`);

  if (!snap) return;

  const course = snap.data();

  if (course.promo) {
    return db
      .doc("courses/stats")
      .set({ totalPromo: FieldValue.increment(-1) }, { merge: true });
  }

  return null;
};

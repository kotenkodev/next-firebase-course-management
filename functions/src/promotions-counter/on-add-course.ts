import {
  FirestoreEvent,
  QueryDocumentSnapshot,
} from "firebase-functions/v2/firestore";
import * as logger from "firebase-functions/logger";
import { FieldValue } from "firebase-admin/firestore";
import { db } from "../init";

type CourseParams = { courseId: string };

export const updatePromoCounter = async (
  event: FirestoreEvent<QueryDocumentSnapshot | undefined, CourseParams>,
) => {
  const courseId = event.params.courseId;
  const snap = event.data;

  logger.debug(`Running add course trigger for courseId ${courseId}`);

  if (!snap) {
    logger.debug("No snapshot data found. Skipping.");
    return;
  }

  const course = snap.data();

  if (course.promo) {
    return db
      .doc("courses/stats")
      .set({ totalPromo: FieldValue.increment(1) }, { merge: true });
  }
  return null;
};

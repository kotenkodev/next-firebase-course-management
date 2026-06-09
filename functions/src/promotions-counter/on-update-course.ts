import {
  FirestoreEvent,
  QueryDocumentSnapshot,
} from "firebase-functions/v2/firestore";
import { Change } from "firebase-functions/v2/firestore"; // Import Change!
import * as logger from "firebase-functions/logger";
import { FieldValue } from "firebase-admin/firestore";
import { db } from "../init";

type CourseParams = { courseId: string };

export const updatePromoCounterOnEdit = async (
  event: FirestoreEvent<
    Change<QueryDocumentSnapshot> | undefined,
    CourseParams
  >,
) => {
  const courseId = event.params.courseId;
  const snap = event.data;

  logger.debug(`Running update course trigger for courseId ${courseId}`);

  if (!snap) return;

  const beforeCourse = snap.before.data();
  const afterCourse = snap.after.data();

  const wasPromo = beforeCourse.promo;
  const isPromo = afterCourse.promo;

  if (!wasPromo && isPromo) {
    logger.debug(`Course ${courseId} was upgraded to a promo.`);
    return db
      .doc("courses/stats")
      .set({ totalPromo: FieldValue.increment(1) }, { merge: true });
  }

  if (wasPromo && !isPromo) {
    logger.debug(`Course ${courseId} is no longer a promo.`);
    return db
      .doc("courses/stats")
      .set({ totalPromo: FieldValue.increment(-1) }, { merge: true });
  }

  return null;
};

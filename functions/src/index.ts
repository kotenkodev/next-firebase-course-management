import { setGlobalOptions } from "firebase-functions/v2";
import { onRequest } from "firebase-functions/v2/https";
import { onDocumentCreated } from "firebase-functions/v2/firestore";
import * as logger from "firebase-functions/logger";
import { db } from "./init";
import { FieldValue } from "firebase-admin/firestore";

setGlobalOptions({ maxInstances: 10 });

export const helloWorld = onRequest((request, response) => {
  logger.info("Hello logs!", { structuredData: true });
  response.send("Hello from Firebase!");
});

export const onAddCourseUpdatePromoCounter = onDocumentCreated(
  {
    document: "courses/{courseId}",
    timeoutSeconds: 540,
    memory: "128MiB",
  },
  async (event) => {
    const courseId = event.params.courseId;
    const snap = event.data;

    logger.debug(`Running add course trigger for courseId: ${courseId}`);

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
  },
);

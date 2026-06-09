import { setGlobalOptions } from "firebase-functions/v2";
import { onRequest } from "firebase-functions/v2/https";
import {
  onDocumentCreated,
  onDocumentDeleted,
  onDocumentUpdated,
} from "firebase-functions/v2/firestore";
import * as logger from "firebase-functions/logger";
import { createUserApp } from "./create-user.js";

setGlobalOptions({ maxInstances: 10 });

export const helloWorld = onRequest((request, response) => {
  logger.info("Hello logs!", { structuredData: true });
  response.send("Hello from Firebase!");
});

export const createUser = onRequest(createUserApp);

export const onAddCourseUpdatePromoCounter = onDocumentCreated(
  {
    document: "courses/{courseId}",
    timeoutSeconds: 300,
    memory: "128MiB",
  },
  async (event) => {
    const { updatePromoCounter } =
      await import("./promotions-counter/on-add-course.js");

    await updatePromoCounter(event);
  },
);

export const onDeleteCourseUpdatePromoCounter = onDocumentDeleted(
  {
    document: "courses/{courseId}",
    timeoutSeconds: 300,
    memory: "128MiB",
  },
  async (event) => {
    const { decreasePromoCounter } =
      await import("./promotions-counter/on-delete-course.js");
    await decreasePromoCounter(event);
  },
);

export const onUpdateCourseUpdatePromoCounter = onDocumentUpdated(
  {
    document: "courses/{courseId}",
    timeoutSeconds: 300,
    memory: "128MiB",
  },
  async (event) => {
    const { updatePromoCounterOnEdit } =
      await import("./promotions-counter/on-update-course.js");
    await updatePromoCounterOnEdit(event);
  },
);

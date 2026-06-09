// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { logger } from "firebase-functions";
import { auth, db } from "./init";
import { getUserCredentialsMiddleware } from "./auth.middleware";
const express = require("express");
const cors = require("cors");

export const createUserApp = express();

createUserApp.use(cors({ origin: true }));
createUserApp.use(express.json());
createUserApp.use(getUserCredentialsMiddleware);

createUserApp.post("/", async (req, res) => {
  logger.debug("Received request to create user", { body: req.body });

  try {
    if (!req.uid || !req.admin) {
      logger.warn("Unauthorized attempt to create user", { uid: req.uid });
      return res.status(403).json({ error: "Forbidden" });
    }

    const email = req.body.email;
    const password = req.body.password;
    const admin = req.body.admin;

    const user = await auth.createUser({
      email,
      password,
    });

    await auth.setCustomUserClaims(user.uid, { admin });

    await db.collection("users").doc(user.uid).set({
      email,
      admin,
      createdAt: new Date(),
    });

    res.status(200).json("User created successfully");
  } catch (error) {
    logger.error("Error creating user", { error });
    res.status(500).json("Internal Server Error");
  }
});

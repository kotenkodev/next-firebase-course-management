// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { logger } from "firebase-functions";
const express = require("express");

export const createUserApp = express();

createUserApp.post("/create-user", async (req, res) => {
  logger.debug("Received request to create user", { body: req.body });

  try {
    // const { createUser } = await import("./create-user/create-user.js");
    // await createUser(req, res);
    res.status(200).json("User created successfully");
  } catch (error) {
    logger.error("Error creating user", { error });
    res.status(500).json("Internal Server Error");
  }
});

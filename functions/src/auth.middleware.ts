import { logger } from "firebase-functions";
import { auth } from "./init";

export function getUserCredentialsMiddleware(req: any, res: any, next: any) {
  logger.debug("Checking user credentials", { headers: req.headers });

  const jwt = req.headers.authorization?.split(" ")[1];

  if (!jwt) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  auth
    .verifyIdToken(jwt)
    .then((decodedToken) => {
      req.uid = decodedToken.uid;
      req.admin = decodedToken.admin || false;
      logger.debug("User authenticated", { uid: decodedToken.uid });
      next();
    })
    .catch((error) => {
      logger.error("Error verifying token", { error });
      res.status(401).json({ error: "Unauthorized" });
    });
}

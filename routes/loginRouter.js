import express from "express";
import myMongoDBUsers from "../db/mongoUserConnector.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { display_name, email, password } = req.body;

  const result = await myMongoDBUsers.loginUser(display_name, email, password);
  if (result.success) {
    console.log("Successfully logged in");
    req.app.locals.loggedInUser = result.username;
    res.json(result);
  } else {
    console.log("Failed to log in");
    res.status(400).json(result);
  }
});

router.post("/signup", async (req, res) => {
  const { display_name, email, password } = req.body;
  const result = await myMongoDBUsers.signup(display_name, email, password);
  if (result.success) {
    console.log("Successfully created new user");
    res.json(result);
  } else {
    console.log("Failed to create user");
    res.status(400).json(result);
  }
});

router.get("/current_user", (req, res) => {
  const username = req.app.locals.loggedInUser;

  if (username) {
    res.json({ username });
  }
});

router.post("/logout", (req, res) => {
  req.app.locals.loggedInUser = null;
  res.json({ success: true });
});

export default router;

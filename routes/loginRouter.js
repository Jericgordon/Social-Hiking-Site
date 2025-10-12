import express from "express";
import myMongoDBUsers from "../db/mongoUserConnector.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { display_name, email, password } = req.body;
  const result = await myMongoDBUsers.loginUser(display_name, email, password);
  if (result.success) {
    console.log("Successfully logged in");
    res.json(result);
  } else {
    console.log("Failed to log in");
    res.status(400).json(result);
  }
});

router.post("/signup", async (req, res) => {
  const { display_name, email, password } = req.body;
  const result = await mongoUsersConnector.signup(
    display_name,
    email,
    password
  );
  if (result.success) {
    console.log("Successfully created new user");
    res.json(result);
  } else {
    console.log("Failed to create user");
    res.status(400).json(result);
  }
});

router.get("/current_user", (req, res) => {
  const token = req.headers.authorization;
  const username = mongoUsersConnector.getUsername(token);
  if (username) {
    res.json({ username });
  }
});

export default router;

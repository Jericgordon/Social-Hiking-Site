import express from "express";
import myMongoDBUsers from "../db/mongoUserConnector.js";
import myMongoDBPosts from "../db/mongoPostConnector.js";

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

router.put("/update-profile", async (req, res) => {
  const currentName = req.app.locals.loggedInUser;
  console.log("currentName", currentName);
  if (!currentName) {
    return res.status(401).json({ error: "User not logged in" });
  }

  try {
    let { display_name, email, password } = req.body;

    // save inputs and remove whitespace
    display_name = display_name?.trim() || null;
    email = email?.trim() || null;
    password = password?.trim() || null;

    console.log(
      "sending displayname ",
      display_name,
      " email ",
      email,
      " password ",
      password,
      "to mongoDBUsers"
    );

    const result = await myMongoDBUsers.updateUserProfile(
      currentName,
      display_name,
      email,
      password
    );

    if (display_name && display_name !== currentName) {
      const postResult = await myMongoDBPosts.updateUserPosts(
        currentName,
        display_name
      );
      if (!postResult.success) {
        console.log("Failed to update posts:", postResult.message);
      }
    }
    if (result.success) {
      if (display_name && display_name !== currentName) {
        req.app.locals.loggedInUser = display_name;
      }
      console.log("Successfully updated user");
      res.json(result);
    } else {
      console.log("Failed to update user");
      res.status(400).json(result);
    }
  } catch (err) {
    console.error("Error updating user:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete("/delete-profile", async (req, res) => {
  const currentName = req.app.locals.loggedInUser;
  if (!currentName) {
    return res.status(401).json({ error: "User not logged in" });
  }
  try {
    const result = await myMongoDBUsers.deleteUser(currentName);

    if (result.success) {
      req.app.locals.loggedInUser = null;
      console.log("Deleted user");
      res.json(result);
    } else {
      console.log("Error deleting user");
      res.status(400).json(result);
    }
  } catch (error) {
    console.error("Error deleting user:", err);
  }
});

export default router;

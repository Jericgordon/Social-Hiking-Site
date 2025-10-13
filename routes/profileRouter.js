import express from "express";
import myMongoDBPosts from "../db/mongoPostConnector.js";

const router = express.Router();

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

router.get("/myPosts", async (req, res) => {
  const username = req.app.locals.loggedInUser;

  // if user isn't logged in
  // show error message
  if (!username) {
    return res.status(401).json({ error: "User not logged in" });
  }

  try {
    // if user logged in
    // show posts by that user
    const posts = await myMongoDBPosts.getPosts({
      query: { user: username },
    });
    res.json({ posts });
  } catch (err) {
    console.error("Error fetching user posts:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;

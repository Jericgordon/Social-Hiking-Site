import express from "express";
import myMongoDB from "../db/mongoPostConnector.js";

const router = express.Router();

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

router.get("/", async (req, res) => {
  const page = req.body.pageNumber || 0;
  console.log("Received request for /api/posts");
  try {
    const posts = await myMongoDB.getPosts();
    res.json({
      posts,
    });
  } catch (err) {
    console.error("Error in /api/posts route:", err);
    res.status(500).json({ error: "Internal Server Error", posts: [] });
  }
});

router.post("/edit", async (req, res) => {
  try {
    console.log("new post in",req.body.postID);
    const postID = req.body.postID;
    const postdata = {};
    postdata.hikeTitle = req.body.hikeTitle;
    postdata.milage = parseInt(req.body.milage);
    postdata.rating = parseInt(req.body.rating);
    postdata.time = Date.now();
    postdata.description = req.body.description;
    postdata.user = req.app.locals.loggedInUser || "anon";
    postdata.trailid = parseInt(req.body.trailid);
    console.log("Editing",postID,postdata);postdata.time = Date.now();
    await myMongoDB.updatePost(postID,postdata);
    res.status(201);
    res.redirect("/");
  } catch (err) {
    console.error("Error in /api/posts route:", err);
    res.status(500).json({ error: "Internal Server Error", posts: [] });
  }
});

router.post("/new", async (req, res) => {
  try {
    console.log("new post in",req.body);
    const postdata = {};
    postdata.hikeTitle = req.body.hikeTitle;
    postdata.milage = parseInt(req.body.milage);
    postdata.rating = parseInt(req.body.rating);
    postdata.time = Date.now();
    postdata.description = req.body.description;
    postdata.user = req.app.locals.loggedInUser || "anon";
    postdata.trailid = parseInt(req.body.trailid);
    await myMongoDB.addPost(postdata);
    res.status(201);
    res.redirect("/");
  } catch (err) {
    console.error("Error in /api/posts route:", err);
    res.status(500).json({ error: "Internal Server Error", posts: [] });
  }
});

router.post("/delete", async (req, res) => {
  console.log("Deleting",req.body.postID);
  try {
    const postdata = req.body.postID;
    await myMongoDB.deletePost(postdata);
    res.status(200).redirect("/profile.html");
  } catch (err) {
    console.error("Error in /api/posts route:", err);
    res.status(500).json({ error: "Internal Server Error", posts: [] });
  }
});

export default router;

import express from "express";
import myMongoDB from "../db/mongoPostConnector.js";

const router = express.Router();

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

router.get("/", async (req, res) => {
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

router.post("/new", async (req,res) => {
  try {
    //console.log("new post in",req.body);
    const postdata = {};
    postdata.hikeTitle = req.body.hikeTitle;
    postdata.milage = parseInt(req.body.milage);
    postdata.rating = parseInt(req.body.rating);
    postdata.description = req.body.description;
    postdata.user = req.body.user;
    postdata.trailid = parseInt(req.body.trailid);
    await myMongoDB.addPost(postdata);
    res.status(201);
    res.redirect("/");
  } catch (err) {
    console.error("Error in /api/posts route:", err);
    res.status(500).json({ error: "Internal Server Error", posts: [] });
  }
});

router.delete("/" , async (req,res) => {
  try {
    const postdata = req.body.postID;
    await myMongoDB.deletePost(postdata);
    res.status(200);
  } catch (err) {
    console.error("Error in /api/posts route:", err);
    res.status(500).json({ error: "Internal Server Error", posts: [] });
  }
});

router.put("/")

export default router;

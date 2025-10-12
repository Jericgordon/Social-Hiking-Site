import express from "express";

const router = express.Router();

router.get("/api/myPosts", async (req, res) => {

    // if user isn't logged in
    // show error message

    // if user logged in
    // show posts by that user
});

export default router;
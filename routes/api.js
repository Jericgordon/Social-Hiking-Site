import express from "express";
import myMongoDB from "../db/mongoTrailConnector.js";
import myMongoDBPosts from "../db/mongoPostConnector.js";

const router = express.Router();

function buildQuery(trailname, miles, milestype) {
  const milesExists = miles && (milestype === "lte" || milestype === "gte");
  const nameExists = trailname ? true : false;
  let milesQuery; //get proper miles query setup
  if (milestype === "lte") {
    milesQuery = { "properties.length_mi_": { $lte: parseInt(miles) } };
  } else if (milestype === "gte") {
    milesQuery = { "properties.length_mi_": { $gte: parseInt(miles) } };
  }
  //setup namequery
  const nameQuery = nameExists
    ? { "properties.name": { $regex: trailname } }
    : null;

  return milesExists && nameExists
    ? { $and: [milesQuery, nameQuery] }
    : milesExists
      ? milesQuery
      : nameQuery;
}

router.get("/trails", async (req, res) => {
  console.log("Received request for /api/trails");
  const { trailname, miles, milestype, pagenumber } = req.query;
  const qpagenumber = pagenumber || 0;

  console.log(
    "trailName:",
    trailname,
    "miles",
    miles,
    "milesType",
    milestype,
    "pagenumber",
    pagenumber
  );

  try {
    let trails;
    //if we have valid params
    if (trailname || milestype === "lte" || milestype === "gte") {
      const qquery = buildQuery(trailname, miles, milestype);
      console.log("returning query", qquery);
      trails = await myMongoDB.getTrails({
        query: qquery,
        pageSize: 20,
        page: qpagenumber,
      });
    } else {
      //default query
      console.log("returning default query");
      trails = await myMongoDB.getTrails({
        query: {},
        pageSize: 20,
        page: qpagenumber,
      });
    }
    res.json({
      trails,
    });
  } catch (err) {
    console.error("Error in /api/posts route:", err);
    res.status(500).json({ error: "Internal Server Error", posts: [] });
  }
});

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

router.get("/posts", async (req, res) => {
  const { pagenumber } = req.query;
  console.log("pagenumber:", pagenumber);
  try {
    const posts = await myMongoDBPosts.getPosts({
      page: pagenumber,
      query: {},
      pageSize: 10,
    });
    res.json({
      posts,
    });
  } catch (err) {
    console.error("Error in /api/posts route:", err);
    res.status(500).json({ error: "Internal Server Error", posts: [] });
  }
});

export default router;

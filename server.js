import postsApi from "./routes/postsApi.js";
import apiRoute from "./routes/api.js";
import loginRouter from "./routes/loginRouter.js";
import profileRouter from "./routes/profileRouter.js";
import postsRouter from "./routes/postsRouter.js";
import express from "express";

const PORT = process.env.PORT || 2000;
const app = express();

app.use(express.static("public"));

app.locals.loggedInUser = null;

app
  .listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  })
  .on("error", (err) => {
    console.error("Failed to start server:", err);
  });

app.use(express.static("public"));
app.use("/api", apiRoute);
app.use("/api", profileRouter);
app.use("/api", loginRouter);
app.use("/api", postsRouter);

app.get("/api/posts", (req, res) => {
  console.log(postsApi.data);
  res.json(postsApi);
});

app.get("/external/gmaps", (req, res) => {
    const {xcor,ycor} = req.query;
    res.redirect(`https://www.google.com/maps/place/${ycor},${xcor}`);
});

import postsApi from "./routes/postsApi.js";
import loginRouter from "./routes/loginRouter.js";
import postsRouter from "./routes/postsRouter.js";
import profileRouter from "./routes/profileRouter.js";
import express from "express";

const PORT = process.env.PORT || 2000;
const app = express();

app.use(express.static("public"));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

app.use(express.static("public"));
app.use("/api", loginRouter);
app.use("/api", postsRouter);
app.use("/api", profileRouter);

// app.get("/api/posts", (req, res) => {
//   console.log(postsApi.data);
//   res.json(postsApi);
// });

app.get("/api/login", (req, res) => {
  console.log("login");
});

app.get("/api/profile", (req, res) => {
  console.log("profile");
});

app.get("/external/gmaps", (req, res) => {
  console.log(postsApi.data);
  res.redirect("http://google.com");
});

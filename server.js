import postsApi from "./routes/postsApi.js";
import loginRouter from "./routes/loginRouter.js";
import postsRouter from "./routes/postsRouter.js";
import profileRouter from "./routes/profileRouter.js";
import PostsRoute from "./routes/posts.js";
import apiRoute from "./routes/api.js";
import express from "express";

const PORT = process.env.PORT || 2000;;
const app = express();

app.use(express.static("public"));

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
}).on('error', (err) => {
    console.error('Failed to start server:', err);
});

app.use(express.static("public"))

app.use("/posts",PostsRoute);
app.use("/api",apiRoute);

app.get

app.get("/api/posts", (req,res) => {
    console.log(postsApi.data);
    res.json(postsApi);
})


app.get("/external/gmaps", (req, res) => {
  console.log(postsApi.data);
  res.redirect("http://google.com");
});

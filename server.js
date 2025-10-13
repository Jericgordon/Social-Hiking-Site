import postsApi from "./routes/postsRouter.js";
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

//app.use("/posts",PostsRoute);
app.use("/api",apiRoute);

app.use("/posts",postsApi);

//this isn't long enough for its own route, but
app.get("/external/gmaps", (req, res) => {
    const {xcor,ycor} = req.query;
    res.redirect(`https://www.google.com/maps/place/${ycor},${xcor}`);
});

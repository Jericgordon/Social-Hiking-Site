import postsApi from "./routes/postsApi.js";
import express from "express";

const PORT = process.env.PORT || 2000;
const app = express();

app.use(express.static("public"));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

app.use(express.static("public"));

app.get("/api/", (req, res) => {
  console.log("HELLO");
  res.send("hi");
});

app.get("/api/posts", (req, res) => {
  console.log(postsApi.data);
  res.json(postsApi);
});

app.get("/external/gmaps", (req, res) => {
  console.log(postsApi.data);
  res.redirect("http://google.com");
});

app.post("/api/login", async (req, res) => {
  const { display_name, email, password } = req.body;
  const result = await mongoUsersConnector.loginUser(
    display_name,
    email,
    password
  );
  if (result.success) {
    console.log("Successfully logged in");
    res.json(result);
  } else {
    console.log("Failed to log in");
    res.status(400).json(result);
  }
});

app.post("/api/signup", async (req, res) => {
  const { display_name, email, password } = req.body;
  const result = await mongoUsersConnector.signup(
    display_name,
    email,
    password
  );
  if (result.success) {
    console.log("Successfully created new user");
    res.json(result);
  } else {
    console.log("Failed to create user");
    res.status(400).json(result);
  }
});

app.get("/current_user", (req, res) => {
  const token = req.headers.authorization;
  const username = mongoUsersConnector.getUsername(token);
  if (username) {
    res.json({ username });
  }
});

import express from "express";

const app = express();
const PORT = 3000;

// optional: if later you have static files (html, css, etc)
// app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send("Lab 4 is running");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
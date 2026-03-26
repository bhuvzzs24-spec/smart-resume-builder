const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate", (req, res) => {
  const { name, skills, education, experience } = req.body;

  res.json({
    name,
    skills,
    education,
    experience,
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
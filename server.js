import express from "express";

const app = express();
const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
  return res.json({ msg: "Hello from Server" });
});

app.listen(PORT, () => console.log(`Server is listening at port: ${PORT}`));

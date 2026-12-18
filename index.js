const express = require("express");
const chalk = require("chalk");
const dayjs = require("dayjs");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Log every request with a colored, timestamped line
app.use((req, res, next) => {
  const time = dayjs().format("YYYY-MM-DD HH:mm:ss");
  console.log(`${chalk.gray(time)} ${chalk.cyan(req.method)} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.json({ message: "Hello from Node.js!", time: dayjs().toISOString() });
});

app.post("/echo", (req, res) => {
  res.json({ received: req.body });
});

app.listen(PORT, () => {
  console.log(chalk.green(`Server running at http://localhost:${PORT}`));
});
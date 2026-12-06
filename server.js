require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/taskmanager";

mongoose.set("strictQuery", true);

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  completed: { type: Boolean, default: false }
}, { timestamps: true });

const Task = mongoose.model("Task", taskSchema);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.render("index", { tasks, error: null });
  } catch (err) {
    console.error(err);
    res.status(500).render("index", { tasks: [], error: "Impossible de charger les tâches." });
  }
});

app.post("/tasks", async (req, res) => {
  const title = (req.body.title || "").trim();
  if (!title) return res.redirect("/");
  try {
    await Task.create({ title });
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur lors de la création de la tâche.");
  }
});

app.post("/tasks/:id/toggle", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (task) {
      task.completed = !task.completed;
      await task.save();
    }
    res.redirect("/");
  } catch (err) {
    res.status(400).send("Identifiant de tâche invalide.");
  }
});

app.post("/tasks/:id/delete", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (err) {
    res.status(400).send("Identifiant de tâche invalide.");
  }
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

async function start() {
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 10000 });
    console.log("Connected to MongoDB");
    app.listen(PORT, "0.0.0.0", () => console.log(`Task Manager running on port ${PORT}`));
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
}
start();

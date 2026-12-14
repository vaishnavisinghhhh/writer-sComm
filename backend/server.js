
import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "database.json");

// Create data folder if it doesn't exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial stories (used only the first time)
const initialStories = [
  {
    id: 1,
    title: "The Midnight Letter",
    content: "Some words are meant to be discovered in silence.",
    author: "Writer'sComm",
    publishedAt: new Date().toISOString(),
    readingTime: 1,
    wordCount: 9,
    likes: 0,
    comments: [],
  },
  {
    id: 2,
    title: "A Quiet Afternoon",
    content: "Sometimes, doing nothing is enough.",
    author: "Writer'sComm",
    publishedAt: new Date().toISOString(),
    readingTime: 1,
    wordCount: 6,
    likes: 0,
    comments: [],
  },
];

// Load saved data or create the first database file
function loadData() {
  if (fs.existsSync(DATA_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
    } catch (error) {
      console.error("Could not read database file:", error);
      process.exit(1);
    }
  }

  const firstData = {
    stories: initialStories,
    subscriptions: {},
  };

  fs.writeFileSync(DATA_FILE, JSON.stringify(firstData, null, 2));

  return firstData;
}

const savedData = loadData();

let stories = savedData.stories || initialStories;
let subscriptions = savedData.subscriptions || {};

// Save all data to the JSON file
function saveData() {
  fs.writeFileSync(
    DATA_FILE,
    JSON.stringify({ stories, subscriptions }, null, 2)
  );
}

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Writer'sComm API is running!" });
});

// GET all stories
app.get("/api/stories", (req, res) => {
  res.json(stories);
});

// GET one story
app.get("/api/stories/:id", (req, res) => {
  const story = stories.find(
    (s) => s.id === Number(req.params.id)
  );

  if (!story) {
    return res.status(404).json({ message: "Story not found" });
  }

  res.json(story);
});

// PUBLISH a story
app.post("/api/stories", (req, res) => {
  const {
    title,
    content,
    author,
    wordCount,
    readingTime,
    publishedAt,
  } = req.body;

  if (!title || !content || !author) {
    return res.status(400).json({
      message: "Title, content and author are required.",
    });
  }

  const newStory = {
    id: Date.now(),
    title,
    content,
    author,
    wordCount: wordCount || 0,
    readingTime: readingTime || 1,
    publishedAt: publishedAt || new Date().toISOString(),
    likes: 0,
    comments: [],
  };

  stories.push(newStory);
  saveData();

  res.status(201).json(newStory);
});

// LIKE a story
app.post("/api/stories/:id/like", (req, res) => {
  const story = stories.find(
    (s) => s.id === Number(req.params.id)
  );

  if (!story) {
    return res.status(404).json({ message: "Story not found" });
  }

  story.likes = (story.likes || 0) + 1;

  saveData();

  res.json({ likes: story.likes });
});

// ADD a comment
app.post("/api/stories/:id/comments", (req, res) => {
  const story = stories.find(
    (s) => s.id === Number(req.params.id)
  );

  const { author, text } = req.body;

  if (!story) {
    return res.status(404).json({ message: "Story not found" });
  }

  if (!author || !text || !text.trim()) {
    return res.status(400).json({
      message: "Author and comment are required.",
    });
  }

  if (!story.comments) {
    story.comments = [];
  }

  const newComment = {
    id: Date.now(),
    author,
    text: text.trim(),
    createdAt: new Date().toISOString(),
  };

  story.comments.push(newComment);
  saveData();

  res.status(201).json(newComment);
});

// CHECK subscription status
app.get("/api/authors/:author/subscribe", (req, res) => {
  const author = req.params.author;
  const email = req.query.email;

  if (!email) {
    return res.status(400).json({ message: "Email is required." });
  }

  const subscribers = subscriptions[author] || [];

  res.json({
    subscribed: subscribers.includes(email),
    count: subscribers.length,
  });
});

// SUBSCRIBE or UNSUBSCRIBE
app.post("/api/authors/:author/subscribe", (req, res) => {
  const author = req.params.author;
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required." });
  }

  if (!subscriptions[author]) {
    subscriptions[author] = [];
  }

  const subscribers = subscriptions[author];
  const existingIndex = subscribers.indexOf(email);

  if (existingIndex !== -1) {
    subscribers.splice(existingIndex, 1);
  } else {
    subscribers.push(email);
  }

  saveData();

  res.json({
    subscribed: subscribers.includes(email),
    count: subscribers.length,
  });
});

// Render-compatible port
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Writer'sComm server running on port ${PORT}`);
});

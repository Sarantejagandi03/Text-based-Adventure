// 1️⃣ Import packages
const express = require("express");
const cors = require("cors");
const path = require("path");


// 2️⃣ Create app
const app = express();

// 3️⃣ Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// 4️⃣ Port
const PORT = 3000;

// 5️⃣ Story Array (Game Data)
const story = [
  {
    text: [
      "You wake up in a dark forest.",
      "Cold wind brushes your face.",
      "The night feels strangely silent."
    ],
    choices: [
      { text: "Go Left", next: 1 },
      { text: "Go Right", next: 2 }
    ]
  },
  {
    text: [
      "You encounter a wild monster!",
      "A shadow jumps from the bushes!",
      "A creature growls in front of you!"
    ],
    choices: [
      { text: "Fight", next: 3 },
      { text: "Run Away", next: 4 }
    ]
  },
  {
    text: [
      "You find a hidden treasure chest!",
      "A golden chest lies before you!",
      "You discover ancient treasure!"
    ],
    choices: []
  },
  {
    text: [
      "You fought bravely but lost.",
      "The monster defeated you.",
      "Your journey ends here."
    ],
    choices: []
  },
  {
    text: [
      "You escaped safely!",
      "You survived the danger.",
      "You live to fight another day."
    ],
    choices: []
  }
];


// 6️⃣ Test Route (Very Important)
app.get("/", (req, res) => {
  res.send("Server is running properly 🚀");
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});


// 7️⃣ Scene Route
app.get("/scene/:index", (req, res) => {
  const index = parseInt(req.params.index);

  // Check if index is valid
  if (isNaN(index) || index < 0 || index >= story.length) {
    return res.status(404).json({
      error: "Scene not found"
    });
  }

  // Pick random text
  const texts = story[index].text;
  const randomText = texts[Math.floor(Math.random() * texts.length)];

  res.json({
    text: randomText,
    choices: story[index].choices
  });
});


// 8️⃣ Start Server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

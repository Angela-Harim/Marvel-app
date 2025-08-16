const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let characters = [
  { id: 1, name: "Spider-Man", realName: "Peter Parker", universe: "Earth-616", image: "https://source.unsplash.com/300x200/?spider-man" },
  { id: 2, name: "Iron Man", realName: "Tony Stark", universe: "Earth-616", image: "https://source.unsplash.com/300x200/?iron-man" },
  { id: 3, name: "Captain America", realName: "Steve Rogers", universe: "Earth-616", image: "https://source.unsplash.com/300x200/?captain-america" },
  { id: 4, name: "Black Widow", realName: "Natasha Romanoff", universe: "Earth-616", image: "https://source.unsplash.com/300x200/?black-widow" },
  { id: 5, name: "Black Panther", realName: "T'Challa", universe: "Earth-616", image: "https://source.unsplash.com/300x200/?black-panther" },
  { id: 6, name: "Doctor Strange", realName: "Stephen Strange", universe: "Earth-616", image: "https://source.unsplash.com/300x200/?doctor-strange" },
  { id: 7, name: "Scarlet Witch", realName: "Wanda Maximoff", universe: "Earth-616", image: "https://source.unsplash.com/300x200/?scarlet-witch" },
  { id: 8, name: "Hulk", realName: "Bruce Banner", universe: "Earth-616", image: "https://source.unsplash.com/300x200/?hulk" },
];

// GET all
app.get("/characters", (req, res) => res.json(characters));

// GET by ID
app.get("/characters/:id", (req, res) => {
  const char = characters.find((c) => c.id === parseInt(req.params.id));
  res.json(char || {});
});

// POST create
app.post("/characters", (req, res) => {
  const newChar = { id: Date.now(), image: `https://source.unsplash.com/300x200/?${req.body.name.toLowerCase().replace(" ", "-")}`, ...req.body };
  characters.push(newChar);
  res.json(newChar);
});

// PUT update
app.put("/characters/:id", (req, res) => {
  const id = parseInt(req.params.id);
  characters = characters.map((c) => (c.id === id ? { ...c, ...req.body, image: `https://source.unsplash.com/300x200/?${req.body.name.toLowerCase().replace(" ", "-")}` } : c));
  res.json(characters.find((c) => c.id === id));
});

// DELETE
app.delete("/characters/:id", (req, res) => {
  const id = parseInt(req.params.id);
  characters = characters.filter((c) => c.id !== id);
  res.json({ message: "Personnage supprimé" });
});

app.listen(5000, () => console.log("Serveur démarré sur http://localhost:5000"));
// index.mjs
import express from "express";
// NASA API
import fetch from "node-fetch";
// solar system data
const planets = (await import("npm-solarsystem")).default;

const app = express();
const PORT = process.env.PORT || 3000;

// debugging for planet imgs that won't load
const planetImageOverrides = {
  mars: "/img/mars.jpg",
  jupiter: "/img/jupiter.jpg",
  pluto: "/img/pluto.jpg"
};

// EJS
app.set("view engine", "ejs");

// static files from /public
app.use(express.static("public"));

// list of planet names for nav
const planetNames = [
  "Mercury",
  "Venus",
  "Earth",
  "Mars",
  "Jupiter",
  "Saturn",
  "Uranus",
  "Neptune",
  "Pluto"
];

// helper to map name to npm-solarsystem function
function getPlanetInfo(planetKey) {
  const map = {
    mercury: planets.getMercury,
    venus: planets.getVenus,
    earth: planets.getEarth,
    mars: planets.getMars,
    jupiter: planets.getJupiter,
    saturn: planets.getSaturn,
    uranus: planets.getUranus,
    neptune: planets.getNeptune,
    pluto: planets.getPluto
  };

  const fn = map[planetKey.toLowerCase()];
  if (!fn) return null;
  return fn(); // returns { name, image, description, moons, ... }
}

// HOME: shows nav w/ planets, random NASA background
app.get("/", async (req, res) => {
  try {
    const apiKey = "9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD";

    const dates = [
      "2024-11-14",
      "2024-11-13",
      "2024-11-12",
      "2024-11-11",
      "2024-11-10",
      "2024-11-09",
      "2024-11-08",
      "2024-11-07",
      "2024-11-06",
      "2024-11-05",
      "2024-11-04",
      "2024-11-03",
      "2024-11-02",
      "2024-11-01"
    ];

    const randomDate = dates[Math.floor(Math.random() * dates.length)];
    const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${randomDate}`;

    const response = await fetch(url);
    const apod = await response.json();

    res.render("index", {
      planetNames,
      currentPage: "home",
      bgImage: apod.url,
      apod
    });
  } catch (err) {
    console.error("Error fetching NASA image:", err);
    res.render("index", {
      planetNames,
      currentPage: "home",
      bgImage: null,
      apod: null
    });
  }
});

// PLANET ROUTE: displays info from npm-solarsystem for given planet
app.get("/planet/:name", (req, res) => {
  const key = req.params.name.toLowerCase();
  const planet = getPlanetInfo(key);

  if (!planet) {
    return res.status(404).send("Unknown planet");
  }

  // if we have a custom image for this planet, use it;
  // otherwise fall back to the image from npm-solarsystem
  const image =
    planetImageOverrides[key] || planet.image;

  res.render("planet", {
    planetNames,
    currentPage: key,
    planet,
    image
  });
});

// NASA ROUTE: uses NASA API to display pic of the day & description
app.get("/nasa", async (req, res) => {
  try {
    const apiKey = "9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD";
    // hardcode the date you worked on the lab
    const date = "2025-11-23";
    const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`;

    const response = await fetch(url);
    const data = await response.json();

    res.render("nasa", {
      planetNames,
      currentPage: "nasa",
      apod: data
    });
  } catch (err) {
    console.error("Error fetching NASA data:", err);
    res.status(500).send("Error fetching NASA data");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

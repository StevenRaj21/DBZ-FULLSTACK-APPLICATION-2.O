const path = require("path");

// Base directory (root of data files)
const DATA_DIR = path.join(__dirname, "..");

// File paths
const CHARACTERS_FILE_PATH = path.join(DATA_DIR, "characters.json");
const PLANETS_FILE_PATH = path.join(DATA_DIR, "planets.json");

// Export 
module.exports = Object.freeze({
  CHARACTERS_FILE_PATH,
  PLANETS_FILE_PATH,
});
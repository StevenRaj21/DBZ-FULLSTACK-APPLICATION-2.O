// planets.js
const { PLANETS_FILE_PATH } = require("./constants/filePath");
const { readJsonFile } = require("./utilities/jsonHandler.util");

const getAllPlanets = () => {
  return readJsonFile(PLANETS_FILE_PATH);
};

module.exports = {
  getAllPlanets,
};
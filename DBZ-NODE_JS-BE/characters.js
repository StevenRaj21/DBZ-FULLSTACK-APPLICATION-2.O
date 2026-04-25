// characters.js
const { CHARACTERS_FILE_PATH } = require("./constants/filePath");
const { readJsonFile } = require("./utilities/jsonHandler.util");

const getAllCharacters = () => {
  return readJsonFile(CHARACTERS_FILE_PATH);
};

const characterStore = getAllCharacters();

module.exports = {
  getAllCharacters,
  characterStore,
};

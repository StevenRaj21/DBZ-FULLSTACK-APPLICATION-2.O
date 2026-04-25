import axios from "axios";

export const getAllCharacters = async () => {
  try {
    const getCharResponse = await axios.get("http://localhost:3000/characters");
    const getCharData = getCharResponse.data;
    return getCharData.items;
  } catch (error) {
    console.log(`error occured at getAllCharacters : ${JSON.stringify(error)}`);
    throw error;
  }
};

export const getAllPlanets = async () => {
  try {
    const getPlanetResponse = await axios.get("http://localhost:3000/planets");
    const getPlanetData = getPlanetResponse.data;
    return getPlanetData.items;
  } catch (error) {
    console.log(`error occured at getAllPlanets : ${JSON.stringify(error)}`);
    throw error;
  }
};

export const getCharacterById = async (id) => {
  const characters = await getAllCharacters();
  return characters.find((character) => character.id === Number(id));
};

export const getPlanetById = async (id) => {
  const planets = await getAllPlanets();
  return planets.find((planet) => planet.id === Number(id));
};

export default getAllCharacters;

import { useEffect, useState } from "react";
import { getAllCharacters } from "../../components/services/dragonBallApi";
import Characters from "../../components/Characters/Characters.component";

const CharactersPage = () => {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const data = await getAllCharacters();
        setCharacters(data);
      } catch (err) {
        console.log("Error fetching characters:", err);
      }
    };

    fetchCharacters();
  }, []);

  return <Characters characters={characters} />;
};

export default CharactersPage;

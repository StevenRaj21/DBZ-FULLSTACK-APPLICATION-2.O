// pages/PlanetsPage.jsx

import "./Planets.Page.css";
import { useEffect, useState } from "react";
import { getAllPlanets } from "../../components/services/dragonBallApi";
import Planets from "../../components/Planets/Planets.component";

const PlanetsPage = () => {
  const [planets, setPlanets] = useState([]);

  useEffect(() => {
    const fetchPlanets = async () => {
      try {
        const data = await getAllPlanets();
        setPlanets(data);
      } catch (err) {
        console.log("Error fetching planets:", err);
      }
    };

    fetchPlanets();
  }, []);

  return (
    <section className="planets-page">
      <Planets planets={planets} />
    </section>
  );
};

export default PlanetsPage;

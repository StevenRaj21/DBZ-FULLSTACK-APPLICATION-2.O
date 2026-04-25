import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import CharactersPage from "./pages/Characters/Characters.Page";
import CharacterDetailPage from "./pages/Details/CharacterDetail.Page";
import PlanetDetailPage from "./pages/Details/PlanetDetail.Page";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home/HomePage/Home.Page";
import PlanetsPage from "./pages/Planets/Planets.Page";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/characters" element={<CharactersPage />} />
          <Route path="/characters/:id" element={<CharacterDetailPage />} />
          <Route path="/planets" element={<PlanetsPage />} />
          <Route path="/planets/:id" element={<PlanetDetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;

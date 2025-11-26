import { useState, useEffect } from "react";
import { loadAnime, saveAnime } from "./data";

// Import your actual components
import Header from "./components/Header";
import FavoriteCards from "./components/FavoriteCards";
import AnimeListTable from "./components/AnimeListTable";
import HelpAccordions from "./components/HelpAccordions";
import AvatarList from "./components/AvatarList";

export default function App() {
  const [animeList, setAnimeList] = useState(loadAnime());

  useEffect(() => {
    saveAnime(animeList);
  }, [animeList]);

  const toggleFavorite = (id) => {
    setAnimeList(prev =>
      prev.map(anime =>
        anime.id === id ? { ...anime, favorite: !anime.favorite } : anime
      )
    );
  };

  const favorites = animeList.filter(a => a.favorite);

  return (
    <>
      <Header />

      <AvatarList items={favorites.map(f => ({
       id: f.id,
       title: f.title,
       synopsis: f.synopsis,
       image: f.image
      }))} />


      {/* Favorites section */}
     <FavoriteCards 
       items={favorites}
       onToggleFavorite={toggleFavorite}
      />

      {/* Table / List page */}
      <AnimeListTable 
        rows={animeList}
        onChange={setAnimeList}
      />

      {/* Help Section */}
      <HelpAccordions />
    </>
  );
}

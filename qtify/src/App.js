import React, { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";
import Faq from "./components/Faq/Faq";
import MusicPlayer from "./components/MusicPlayer/MusicPlayer";
import AlbumDetailsPage from "./pages/AlbumDetailsPage/AlbumDetailsPage";
import {
  fetchTopAlbums,
  fetchNewAlbums,
  fetchSongs,
  fetchGenres,
} from "./api/api";

function App() {
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbums] = useState([]);
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const [topData, newData, songsData] = await Promise.all([
        fetchTopAlbums(),
        fetchNewAlbums(),
        fetchSongs(),
      ]);
      setTopAlbums(topData);
      setNewAlbums(newData);
      setSongs(songsData);
      if (songsData.length > 0) {
        setCurrentSong(songsData[0]);
      }
    };

    loadData();
  }, []);

  const allAlbums = [...topAlbums, ...newAlbums];

  return (
    <div className="App">
      <Navbar searchData={allAlbums} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Section title="Top Albums" data={topAlbums} type="album" />
              <Section title="New Albums" data={newAlbums} type="album" />
              <Section
                title="Songs"
                data={songs}
                type="song"
                filterSource={fetchGenres}
                onSelectSong={setCurrentSong}
              />
              <Faq />
            </>
          }
        />
        <Route
          path="/album/:slug"
          element={
            <AlbumDetailsPage
              albums={allAlbums}
              onSelectSong={setCurrentSong}
            />
          }
        />
      </Routes>
      <MusicPlayer song={currentSong} />
    </div>
  );
}

export default App;

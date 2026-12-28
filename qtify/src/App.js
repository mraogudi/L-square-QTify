import React, { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";
import { fetchTopAlbums, fetchNewAlbums } from "./api/api";

function App() {
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbums] = useState([]);

  useEffect(() => {
    const loadAlbums = async () => {
      const [topData, newData] = await Promise.all([
        fetchTopAlbums(),
        fetchNewAlbums(),
      ]);
      setTopAlbums(topData);
      setNewAlbums(newData);
    };

    loadAlbums();
  }, []);

  return (
    <div className="App">
      <Navbar searchData={[...topAlbums, ...newAlbums]} />
      <Hero />
      <Section title="Top Albums" data={topAlbums} />
      <Section title="New Albums" data={newAlbums} />
    </div>
  );
}

export default App;

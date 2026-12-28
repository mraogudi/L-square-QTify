import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Pagination } from "@mui/material";
import axios from "axios";
import { BACKEND_ENDPOINT } from "../../api/api";
import styles from "./AlbumDetailsPage.module.css";

const SONGS_PER_PAGE = 13;

function formatDuration(ms) {
  const totalSeconds = Math.floor((ms || 0) / 1000);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function formatTotalDuration(songs) {
  const totalMs = songs.reduce((sum, s) => sum + (s.durationInMs || 0), 0);
  const totalMinutes = Math.floor(totalMs / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return hours > 0 ? `${hours} hr ${mins} min` : `${mins} min`;
}

function AlbumDetailsPage({ albums, onSelectSong }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [album, setAlbum] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
    const found = albums.find((item) => item.slug === slug);
    if (found) {
      setAlbum(found);
      return;
    }

    axios
      .get(`${BACKEND_ENDPOINT}/albums/slug/${slug}`)
      .then((res) => setAlbum(res.data))
      .catch((err) => console.error("Failed to fetch album details:", err));
  }, [slug, albums]);

  if (!album) {
    return <div className={styles.loading}>Loading album...</div>;
  }

  const songs = album.songs || [];
  const pageCount = Math.max(1, Math.ceil(songs.length / SONGS_PER_PAGE));
  const paginatedSongs = songs.slice(
    (page - 1) * SONGS_PER_PAGE,
    page * SONGS_PER_PAGE
  );

  const handleShuffle = () => {
    if (songs.length > 0 && onSelectSong) {
      const randomSong = songs[Math.floor(Math.random() * songs.length)];
      onSelectSong(randomSong);
    }
  };

  return (
    <div className={styles.container}>
      <button
        type="button"
        className={styles.backButton}
        onClick={() => navigate("/")}
        aria-label="Back to home"
      >
        ←
      </button>

      <div className={styles.heroRow}>
        <img
          src={album.image}
          alt={album.title}
          className={styles.albumCover}
        />
        <div className={styles.albumInfo}>
          <h1 className={styles.albumTitle}>{album.title}</h1>
          <p className={styles.albumDescription}>{album.description}</p>
          <p className={styles.albumStats}>
            {songs.length} songs • {formatTotalDuration(songs)} •{" "}
            {album.follows} Follows
          </p>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.shuffleBtn}
              onClick={handleShuffle}
            >
              Shuffle
            </button>
            <button
              type="button"
              className={styles.libraryBtn}
              onClick={() => songs[0] && onSelectSong && onSelectSong(songs[0])}
            >
              Add to library
            </button>
          </div>
        </div>
      </div>

      {pageCount > 1 && (
        <div className={styles.paginationWrapper}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={(e, value) => setPage(value)}
            sx={{
              "& .MuiPaginationItem-root": {
                color: "#ffffff",
              },
              "& .Mui-selected": {
                backgroundColor: "#34c94b !important",
                color: "#121212",
                fontWeight: 600,
              },
            }}
          />
        </div>
      )}

      <div className={styles.tableWrapper}>
        <div className={styles.tableHeader}>
          <span>Title</span>
          <span>Artist</span>
          <span className={styles.durationCol}>Duration</span>
        </div>
        {paginatedSongs.map((song) => (
          <div
            key={song.id}
            className={styles.songRow}
            onClick={() => onSelectSong && onSelectSong(song)}
          >
            <div className={styles.songTitleCell}>
              <img
                src={song.image}
                alt={song.title}
                className={styles.songThumb}
              />
              <span>{song.title}</span>
            </div>
            <span className={styles.artistCell}>
              {(song.artists || []).join(", ")}
            </span>
            <span className={styles.durationCol}>
              {formatDuration(song.durationInMs)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AlbumDetailsPage;

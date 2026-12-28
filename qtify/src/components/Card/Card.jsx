import React from "react";
import { Chip, Tooltip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import styles from "./Card.module.css";

function Card({ data, type = "album", onSelectSong }) {
  const navigate = useNavigate();
  const { image, follows, likes, title, songs, slug } = data;
  const chipLabel =
    type === "song" ? `${likes} Likes` : `${follows} Follows`;

  const handleClick = () => {
    if (type === "song") {
      if (onSelectSong) onSelectSong(data);
    } else if (slug) {
      navigate(`/album/${slug}`);
    }
  };

  const cardContent = (
    <div className={styles.wrapper} onClick={handleClick}>
      <div className={styles.card}>
        <img src={image} alt={title} className={styles.image} loading="lazy" />
        <div className={styles.banner}>
          <Chip label={chipLabel} size="small" className={styles.chip} />
        </div>
      </div>
      <div className={styles.titleWrapper}>
        <p>{title}</p>
      </div>
    </div>
  );

  if (type === "album" && songs && songs.length >= 0) {
    return (
      <Tooltip title={`${songs.length} songs`} placement="top" arrow>
        {cardContent}
      </Tooltip>
    );
  }

  return cardContent;
}

export default Card;

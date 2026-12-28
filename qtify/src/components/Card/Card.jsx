import React from "react";
import { Chip, Tooltip } from "@mui/material";
import styles from "./Card.module.css";

function Card({ data }) {
  const { image, follows, title, songs } = data;

  const cardContent = (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <img src={image} alt={title} className={styles.image} loading="lazy" />
        <div className={styles.banner}>
          <Chip
            label={`${follows} Follows`}
            size="small"
            className={styles.chip}
          />
        </div>
      </div>
      <div className={styles.titleWrapper}>
        <p>{title}</p>
      </div>
    </div>
  );

  if (songs && songs.length >= 0) {
    return (
      <Tooltip title={`${songs.length} songs`} placement="top" arrow>
        {cardContent}
      </Tooltip>
    );
  }

  return cardContent;
}

export default Card;

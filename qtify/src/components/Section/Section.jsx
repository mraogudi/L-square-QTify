import React, { useState } from "react";
import { CircularProgress } from "@mui/material";
import Card from "../Card/Card";
import styles from "./Section.module.css";

function Section({ title, data }) {
  const [collapsed, setCollapsed] = useState(false);

  const handleToggle = () => {
    setCollapsed((prev) => !prev);
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <button
          type="button"
          className={styles.toggleButton}
          onClick={handleToggle}
        >
          {collapsed ? "Show All" : "Collapse"}
        </button>
      </div>

      {!data || data.length === 0 ? (
        <div className={styles.loader}>
          <CircularProgress />
        </div>
      ) : (
        <div className={collapsed ? styles.collapsedRow : styles.grid}>
          {data.map((item) => (
            <Card key={item.id} data={item} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Section;

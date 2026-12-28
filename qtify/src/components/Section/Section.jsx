import React, { useEffect, useState } from "react";
import { CircularProgress, Tab, Tabs } from "@mui/material";
import Card from "../Card/Card";
import Carousel from "../Carousel/Carousel";
import styles from "./Section.module.css";

function Section({ title, data, type = "album", filterSource, onSelectSong }) {
  const [carouselToggle, setCarouselToggle] = useState(true);
  const [filters, setFilters] = useState([{ key: "all", label: "All" }]);
  const [selectedFilterIndex, setSelectedFilterIndex] = useState(0);

  useEffect(() => {
    if (filterSource) {
      filterSource().then((genres) => {
        if (Array.isArray(genres) && genres.length > 0) {
          setFilters([{ key: "all", label: "All" }, ...genres]);
        }
      });
    }
  }, [filterSource]);

  const handleToggle = () => {
    setCarouselToggle((prev) => !prev);
  };

  const handleFilterChange = (event, newValue) => {
    setSelectedFilterIndex(newValue);
  };

  const showFilters = filters.length > 1;
  const filteredData =
    showFilters && selectedFilterIndex !== 0
      ? data.filter(
          (item) => item.genre?.key === filters[selectedFilterIndex]?.key
        )
      : data;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {type !== "song" && (
          <button
            type="button"
            className={styles.toggleButton}
            onClick={handleToggle}
          >
            {carouselToggle ? "Show All" : "Collapse"}
          </button>
        )}
      </div>

      {showFilters && (
        <div className={styles.filterWrapper}>
          <Tabs
            value={selectedFilterIndex}
            onChange={handleFilterChange}
            TabIndicatorProps={{
              style: { backgroundColor: "var(--color-primary)" },
            }}
            aria-label="genre tabs"
          >
            {filters.map((filter) => (
              <Tab
                key={filter.key}
                label={filter.label}
                className={styles.tab}
              />
            ))}
          </Tabs>
        </div>
      )}

      {!data || data.length === 0 ? (
        <div className={styles.loader}>
          <CircularProgress />
        </div>
      ) : (
        <div className={styles.cardsWrapper}>
          {!carouselToggle ? (
            <div className={styles.grid}>
              {filteredData.map((item) => (
                <Card
                  key={item.id}
                  data={item}
                  type={type}
                  onSelectSong={onSelectSong}
                />
              ))}
            </div>
          ) : (
            <Carousel
              data={filteredData}
              renderComponent={(item) => (
                <Card data={item} type={type} onSelectSong={onSelectSong} />
              )}
            />
          )}
        </div>
      )}
    </section>
  );
}

export default Section;

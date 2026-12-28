import React, { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../Button/Button";
import Logo from "../Logo/Logo";
import Search from "../Search/Search";
import FeedbackModal from "../FeedbackModal/FeedbackModal";
import styles from "./Navbar.module.css";

function Navbar({ searchData }) {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  return (
    <>
      <nav className={styles.navbar}>
        <Link to="/">
          <Logo />
        </Link>
        <Search
          placeholder="Search a album of your choice"
          searchData={searchData}
        />
        <Button onClick={() => setIsFeedbackOpen(true)}>Give Feedback</Button>
      </nav>
      <FeedbackModal
        open={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
      />
    </>
  );
}

export default Navbar;

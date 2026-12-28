import React, { useEffect, useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";
import { fetchFaq } from "../../api/api";
import styles from "./Faq.module.css";

function ExpandIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6 9L12 15L18 9"
        stroke="#34C94B"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Faq() {
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    fetchFaq().then(setFaqs);
  }, []);

  return (
    <section className={styles.faqSection}>
      <h2 className={styles.heading}>FAQs</h2>
      <div className={styles.accordionList}>
        {faqs.map((item, index) => (
          <Accordion key={index} className={styles.accordion}>
            <AccordionSummary
              expandIcon={<ExpandIcon />}
              aria-controls={`faq-content-${index}`}
              id={`faq-header-${index}`}
              className={styles.summary}
            >
              <Typography className={styles.question}>
                {item.question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails className={styles.details}>
              <Typography className={styles.answer}>{item.answer}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </div>
    </section>
  );
}

export default Faq;

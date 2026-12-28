import axios from "axios";

export const BACKEND_ENDPOINT = "https://qtify-backend.labs.crio.do";

export const fetchTopAlbums = async () => {
  try {
    const response = await axios.get(`${BACKEND_ENDPOINT}/albums/top`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch top albums:", error);
    return [];
  }
};

export const fetchNewAlbums = async () => {
  try {
    const response = await axios.get(`${BACKEND_ENDPOINT}/albums/new`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch new albums:", error);
    return [];
  }
};

export const fetchSongs = async () => {
  try {
    const response = await axios.get(`${BACKEND_ENDPOINT}/songs`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch songs:", error);
    return [];
  }
};

export const fetchGenres = async () => {
  try {
    const response = await axios.get(`${BACKEND_ENDPOINT}/genres`);
    return response.data?.data || [];
  } catch (error) {
    console.error("Failed to fetch genres:", error);
    return [];
  }
};

export const fetchFaq = async () => {
  try {
    const response = await axios.get(`${BACKEND_ENDPOINT}/faq`);
    return response.data?.data || [];
  } catch (error) {
    console.error("Failed to fetch FAQs:", error);
    return [];
  }
};

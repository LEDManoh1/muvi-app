import axios, { AxiosInstance } from "axios";

const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhMWI0NzE4YjIwZDdlNzhlNzllMTBiMGJjY2ZiZmYxOSIsIm5iZiI6MTc1Nzk4MzY0Ni4wNTYsInN1YiI6IjY4YzhiMzllNzkwYTZkNzdjODc4YmQ1ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.DdIwDF0yaUpV8nN4UBw3vcZD_VBPtdWWBnmDRLP7axU";
const BASE_URL = "https://api.themoviedb.org/3/";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${ACCESS_TOKEN}`,
    accept: "application/json",
  },
});

export default axiosInstance;

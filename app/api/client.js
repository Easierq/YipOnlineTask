import axios from "axios";
import authStorage from "../auth/storage";

const BASE_URL = "https://kwita-server.onrender.com/api";
// const BASE_URL = "https://real-estate.cyclic.app/api";

// const TOKEN = authStorage.getToken();

export const publicRequest = axios.create({
  baseURL: BASE_URL,
});

export const userRequest = axios.create({
  baseURL: BASE_URL,
  // headers: { token: `Bearer ${TOKEN}` },
});

import axios from "axios";
const BASE_URL = "http://localhost:9981/ai";

export const getAIResponse = (query) => {
  return axios.post(`${BASE_URL}/chat`, { query });
};

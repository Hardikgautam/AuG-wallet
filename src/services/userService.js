import axios from "axios";

const BASE_URL = "http://localhost:9981/api/users";

export const signUp = (userData) => {
  return axios.post(`${BASE_URL}/signup`, userData);
};

export const login = (loginData) => {
  return axios.post(`${BASE_URL}/login`, loginData);
};

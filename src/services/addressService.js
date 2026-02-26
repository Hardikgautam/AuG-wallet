import axios from "axios";

const BASE_URL = "http://localhost:9981/address";

export const getAddressesWithNotNullLine2 = () => {
  return axios.get(`${BASE_URL}/findByAddressLine2IsNotNull`);
};

export const getAddressesWithNullLine2 = () => {
  return axios.get(`${BASE_URL}/findByAddressLine2IsNull`);
};

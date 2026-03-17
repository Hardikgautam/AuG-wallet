import axios from "axios";

const BASE_URL = "http://localhost:9981/customer";

export const saveCustomer = (customerData) => {
  return axios.post(`${BASE_URL}/create`, customerData);
};

export const validateCustomer = (loginCredentials) => {
  return axios.post(`${BASE_URL}/isValidUser`, loginCredentials);
};

export const getByLastName = (lastName) => {
  return axios.get(`${BASE_URL}/get/findByLastName/${lastName}`);
};

export const findByFirstNameContaining = (firstName) => {
  return axios.get(`${BASE_URL}/get/findByFirstNameContaining/${firstName}`);
};

export const getAllCustomers = (params) => {
  return axios.get(`${BASE_URL}/all`, {
    params: {
      page: params.page || 0,
      size: params.size || 5,
      sortBy: params.sortBy || "firstName",
      sortDir: params.sortDir || "asc",
      search: params.search || "",
    },
  });
};

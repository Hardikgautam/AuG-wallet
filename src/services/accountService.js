import axios from "axios";

const BASE_URL = "http://localhost:9981/account";

export const createAccount = (accountData) => {
  return axios.post(`${BASE_URL}/create`, accountData);
};

export const getAccountsByEmail = (email) => {
  return axios.get(`${BASE_URL}/getAccountsByEmailId/${email}`);
};

export const getAccountsByBalanceGreater = (balance) => {
  return axios.get(
    `${BASE_URL}/get/findByOpeningBalanceGreaterThan/${balance}`,
  );
};

export const getDistinctAccountTypes = () => {
  return axios.get(`${BASE_URL}/get/getDistinctAccType`);
};

export const getAccountsOrderedByBalance = () => {
  return axios.get(`${BASE_URL}/findByOrderByOpeningBalanceAsc`);
};

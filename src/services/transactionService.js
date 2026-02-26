import axios from "axios";

const BASE_URL = "http://localhost:9981/transaction";

export const depositAmount = (data) => {
  return axios.post(`${BASE_URL}/depositAmountInAccount`, data);
};

export const withdrawAmount = (data) => {
  return axios.post(`${BASE_URL}/withDrawAmountInAccount`, data);
};

export const fundTransfer = (data) => {
  return axios.post(`${BASE_URL}/fundTransfer`, data);
};

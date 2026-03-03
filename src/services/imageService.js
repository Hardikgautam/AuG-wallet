import axios from "axios";

const BASE_URL = "http://localhost:9981/image";

// New: Constant for the image viewing endpoint
export const VIEW_IMAGE_URL = `${BASE_URL}/view`;

/**
 * Uploads a single document
 */
export const uploadDocument = (customerId, file, docType) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("docType", docType); // "AADHAR" | "PAN" | "LICENSE"

  return axios.post(`${BASE_URL}/upload/${customerId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

/**
 * Uploads multiple documents sequentially
 */
export const uploadAllDocuments = async (customerId, files) => {
  const results = {};

  if (files.aadhar) {
    results.aadhar = await uploadDocument(customerId, files.aadhar, "AADHAR");
  }
  if (files.pan) {
    results.pan = await uploadDocument(customerId, files.pan, "PAN");
  }
  if (files.license) {
    results.license = await uploadDocument(
      customerId,
      files.license,
      "LICENSE",
    );
  }

  return results;
};

/**
 * Fetches document metadata (JSON) by ID
 */
export const getDocumentById = (docId) => {
  return axios.get(`${BASE_URL}/get/${docId}`);
};

/**
 * Fetches all document metadata for a specific customer
 */
export const getDocumentsByCustomerId = (customerId) => {
  return axios.get(`${BASE_URL}/customer/${customerId}`);
};

/**
 * Fetches specific document metadata by Customer ID and Type
 */
export const getDocumentByType = (customerId, docType) => {
  return axios.get(`${BASE_URL}/doc/${customerId}/${docType}`);
};

/**
 * Deletes a document by ID
 */
export const deleteDocument = (docId) => {
  return axios.delete(`${BASE_URL}/delete/${docId}`);
};

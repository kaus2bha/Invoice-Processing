import axios from "axios";

const API_URL = "http://localhost:8080";

export const saveInvoice = async (payload) => {
  try {
    const response = await axios.post(
      `${API_URL}/invoice`,
      payload,
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
    return response.data;
  } catch (error) {
    console.error(
      "API Error:",
      error.response?.data || error.message
    );
    throw error; // let caller decide what to do
  }
};

export const getAllInvoices = async () => {
  try {
    const response = await axios.get(`${API_URL}/invoice`);
    return response.data;
  } catch (error) {
    console.error(
      "API Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const deleteInvoice = async (id) => {
  try {
    const response = await axios.delete(
      `${API_URL}/invoice/${id}`
    );
    return response.data;
  } catch (error) {
    console.error(
      "API Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

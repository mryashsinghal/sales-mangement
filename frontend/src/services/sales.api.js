import axios from "axios";

const API = axios.create({
  baseURL: "https://sales-mangement-backend.onrender.com/api", // Update if deployed
});

export const fetchSales = async (params) => {
  //console.log("Fetching sales data with params:", params);
  const response = await API.get("/sales", { params });
  //console.log("Fetched sales data:", response.data.data);
  return response.data;
};

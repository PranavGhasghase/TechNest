import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8080/api/v1",
  headers:{
    Accept:"application/json"
  },
  timeout: 10000,
});

export default apiClient;

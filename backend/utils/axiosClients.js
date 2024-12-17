import axios from "axios";

const axiosClient = axios.create({
    baseURL: "http://localhost:8000/api", // Cambia por la URL de tu backend
    withCredentials: true, // Para enviar cookies si usas autenticación
});

export default axiosClient;

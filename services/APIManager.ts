import axios from "axios";


const APIManager = axios.create({
    baseURL: "https://715aabf39c16.ngrok-free.app/api/",
    responseType: 'json',
    withCredentials: true,
});

export default APIManager;
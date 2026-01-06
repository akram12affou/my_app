import axios from 'axios';

// Replace with your machine's local IP address
// const API_URL = 'http://localhost:8000/api'; // For Web
const API_URL = 'http://192.168.8.237:8000/api'; // For Physical Device / Emulator

const client = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

export default client;
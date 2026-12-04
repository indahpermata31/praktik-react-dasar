import axios from "axios";

const api = axios.create({ // axios.create() -> membuat konfigurasi axios
    baseURL: import.meta.env.VITE_API_URL, // baseURL -> mengambil alamat API dari .env
    headers: { // menentukan format data yang dikirim
        "Content-Type": "application/json"
    }
});

export default api; // agar konfigurasi ini bisa digunakan file lain
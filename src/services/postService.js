import api from "./api";

// const API_URL = `${import.meta.env.VITE_API_URL}/posts`;

// GET: mengambil semua postingan
export const getPosts = () => {
    return api.get("/posts");
};

// POST; menambahkan postingan
export const createPost = (data) => {
    return api.post("/posts", data);
};

// PUT: memperbarui seluruh data postingan
export const updatePost = (id, data) => {
    return api.put(`/posts/${id}`, data);
};

// PATCH: memperbarui sebagian data postingan
export const patchPost = (id, data) => {
    return api.patch(`/posts/${id}`,data);
};

// DELETE: menghapus postingan
export const deletePost = (id) => {
    return api.delete(`/posts/${id}`);
};

// kenapa kode ini dipisahkan?
// supaya request API tidak ditulis berulang kali di halaman react.
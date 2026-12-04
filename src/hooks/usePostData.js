import { useState, useEffect } from "react";
import {
    getPosts,
    deletePost
} from "../services/postService";

const usePostData = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchPosts = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getPosts();
            setPosts(response.data);
        } catch {
            setError("Gagal mengambil berita.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Hapus berita ini?")) return;

        try {
            await deletePost(id);

            setPosts((prev) =>
                prev.filter((post) => post.id !== id)
            );
        } catch {
            alert("Gagal menghapus berita.");
        }
    };

    return {
        posts,
        setPosts,
        loading,
        error,
        fetchPosts,
        handleDelete
    };
};

export default usePostData;

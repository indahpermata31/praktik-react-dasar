
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { postSchema } from "../schemas/postSchema";
import Button from "../componens/Elements/Button";

import {
    getPosts,
    createPost,
    updatePost,
    deletePost
} from "../services/postService";

const Posts = () => {

    // STATE
    const [posts, setPosts] = useState([]); // menyimpan daftar postingan dari api
    const [loading, setLoading] = useState(true); // menandakan apakah data sedang dimuat
    const [error, setError] = useState(""); // menyimpan pesan error jika gagal
    const [editingPost, setEditingPost] = useState(null); // menandakan apakah kita sedang mengedit post tertentu

    // REACT HOOK FORM
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(postSchema), // validasi form menggunakan aturan di postSchema.js
        defaultValues: {
            title: "",
            body: ""
        }
    });

    // GET: MENGAMBIL DATA
    const fetchPosts = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getPosts(); // memanggil service API (GET)
            setPosts(response.data); // menyimpan data ke state posts

        } catch (error) {
            setError("Gagal mengambil data postingan.");

        } finally {
            setLoading(false); // matikan loading selesai atau gagal
        }
    };

    useEffect(() => {
        fetchPosts(); // dijalankan otomatis sekali saat komponen pertama kali dibuka
    }, []);

    // POST DAN PUT: MENYIMPAN DATA
    const onSubmit = async (data) => {
        try {
            if (editingPost) {
                const response = await updatePost(
                    editingPost.id,
                    {
                        ...data,
                        userId: editingPost.userId
                    }
                );

                setPosts((prevPosts) =>
                    prevPosts.map((post) =>
                        post.id === editingPost.id
                            ? { ...post, ...response.data }
                            : post
                    )
                );

                alert("Postingan berhasil diperbarui!");

            } else {
                const response = await createPost({
                    ...data,
                    userId: 1
                });

                setPosts((prevPosts) => [
                    response.data,
                    ...prevPosts
                ]);

                alert("Postingan berhasil ditambahkan!");
            }

            reset({
                title: "",
                body: ""
            });

            setEditingPost(null);

        } catch (error) {
            alert("Gagal menyimpan postingan.");
        }
    };

    // EDIT
    const handleEdit = (post) => {
        setEditingPost(post);

        reset({
            title: post.title,
            body: post.body
        });
    };

    // DELETE
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Yakin ingin menghapus postingan ini?"
        );

        if (!confirmDelete) return;

        try {
            await deletePost(id);

            setPosts((prevPosts) =>
                prevPosts.filter((post) => post.id !== id)
            );

            alert("Postingan berhasil dihapus!");

        } catch (error) {
            alert("Gagal menghapus postingan.");
        }
    };

    // MEMBATALKAN EDIT
    const handleCancel = () => {
        setEditingPost(null);

        reset({
            title: "",
            body: ""
        });
    };

    // LOADING STATE
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-lg font-medium text-blue-600">
                    Sedang mengambil data...
                </p>
            </div>
        );
    }

    // ERROR STATE
    if (error) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-4">
                <p className="text-red-600">{error}</p>

                <Button onClick={fetchPosts}>
                    Coba Lagi
                </Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 px-4 py-10">
            <div className="mx-auto max-w-4xl">

                <h1 className="mb-8 text-3xl font-bold text-gray-800">
                    Manajemen Postingan
                </h1>

                {/* FORM POST DAN PUT */}
                <div className="mb-10 rounded-xl bg-white p-6 shadow-md">

                    <h2 className="mb-5 text-xl font-bold text-gray-800">
                        {editingPost ? "Edit Postingan" : "Tambah Postingan"}
                    </h2>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5"
                    >

                        <div>
                            <label className="mb-2 block font-medium text-gray-700">
                                Judul Postingan
                            </label>

                            <input
                                type="text"
                                {...register("title")}
                                placeholder="Masukkan judul"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            />

                            {errors.title && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.title.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block font-medium text-gray-700">
                                Isi Postingan
                            </label>

                            <textarea
                                {...register("body")}
                                placeholder="Masukkan isi postingan"
                                rows="4"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            />

                            {errors.body && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.body.message}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-wrap gap-3">

                            <Button
                                type="submit"
                                disabled={isSubmitting}
                            >
                                {isSubmitting
                                    ? "Menyimpan..."
                                    : editingPost
                                        ? "Simpan Perubahan"
                                        : "Tambah Postingan"}
                            </Button>

                            {editingPost && (
                                <Button
                                    type="button"
                                    onClick={handleCancel}
                                >
                                    Batal
                                </Button>
                            )}

                        </div>
                    </form>
                </div>

                {/* DAFTAR POSTINGAN */}
                <h2 className="mb-5 text-2xl font-bold text-gray-800">
                    Daftar Postingan
                </h2>

                {/* EMPTY STATE */}
                {posts.length === 0 ? (
                    <div className="rounded-xl bg-white p-8 text-center text-gray-500 shadow">
                        Belum ada postingan.
                    </div>
                ) : (
                    <div className="grid gap-5">

                        {posts.map((post) => (
                            <div
                                key={post.id}
                                className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                            >

                                <h3 className="mb-3 text-lg font-bold text-gray-800">
                                    {post.title}
                                </h3>

                                <p className="mb-5 leading-relaxed text-gray-600">
                                    {post.body}
                                </p>

                                <div className="flex gap-3">

                                    <Button
                                        onClick={() => handleEdit(post)}
                                    >
                                        Edit
                                    </Button>

                                    <Button
                                        onClick={() => handleDelete(post.id)}
                                    >
                                        Hapus
                                    </Button>

                                </div>
                            </div>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
};

export default Posts;

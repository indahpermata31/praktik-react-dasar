import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { postSchema } from "../schemas/postSchema";

import {
    createPost,
    updatePost,
    patchPost
} from "../services/postService";

const usePostForm = (setPosts) => {
    const [editingPost, setEditingPost] = useState(null);
    const [editingMode, setEditingMode] = useState("put");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(postSchema),
        defaultValues: {
            title: "",
            body: ""
        }
    });

    const onSubmit = async (data) => {
        try {
            if (editingPost) {
                const response = editingMode === "patch"
                    ? await patchPost(editingPost.id, {
                        title: data.title
                    })
                    : await updatePost(editingPost.id, data);

                setPosts((prev) =>
                    prev.map((post) =>
                        post.id === editingPost.id
                            ? {
                                ...post,
                                ...response.data,
                                ...(editingMode === "patch"
                                    ? { title: data.title }
                                    : {})
                            }
                            : post
                    )
                );
            } else {
                const response = await createPost(data);

                setPosts((prev) => [
                    response.data,
                    ...prev
                ]);
            }

            handleCancel();
        } catch {
            alert("Gagal menyimpan berita.");
        }
    };

    const handleEdit = (post) => {
        setEditingPost(post);
        setEditingMode("put");

        reset({
            title: post.title,
            body: post.body
        });
    };

    const handlePatchEdit = (post) => {
        setEditingPost(post);
        setEditingMode("patch");

        reset({
            title: post.title,
            body: post.body
        });
    };

    const handleCancel = () => {
        setEditingPost(null);
        setEditingMode("put");

        reset({
            title: "",
            body: ""
        });
    };

    return {
        editingPost,
        editingMode,
        register,
        handleSubmit,
        errors,
        isSubmitting,
        onSubmit,
        handleEdit,
        handlePatchEdit,
        handleCancel
    };
};

export default usePostForm;

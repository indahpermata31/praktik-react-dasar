import PostForm from "../componens/Posts/PostForm";
import PostList from "../componens/Posts/PostList";
import PostLoading from "../componens/Posts/PostLoading";
import usePostData from "../hooks/usePostData";
import usePostForm from "../hooks/usePostForm";

const Posts = () => {
    // Mengelola data berita
    const {
        posts,
        setPosts,
        loading,
        error,
        fetchPosts,
        handleDelete
    } = usePostData();

    // Mengelola form dan CRUD
    const {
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
    } = usePostForm(setPosts);

    // Tampilan loading
    if (loading) return <PostLoading />;

    // Tampilan error
    if (error) {
        return (
            <div className="p-6 text-center">
                <p className="text-red-500">{error}</p>
                <button onClick={fetchPosts}>
                    Coba Lagi
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">
                    Manajemen Berita
                </h1>

                <PostForm
                    editingPost={editingPost}
                    editingMode={editingMode}
                    register={register}
                    errors={errors}
                    isSubmitting={isSubmitting}
                    onSubmit={handleSubmit(onSubmit)}
                    onCancel={handleCancel}
                />

                <PostList
                    posts={posts}
                    onEdit={handleEdit}
                    onPatchEdit={handlePatchEdit}
                    onDelete={handleDelete}
                />
            </div>
        </div>
    );
};

export default Posts;

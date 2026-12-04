import PostCard from "./PostCard";

const PostList = ({ posts, onEdit, onPatchEdit, onDelete }) => {
    if (posts.length === 0) {
        return (
            <p className="text-center text-gray-500">
                Belum ada berita.
            </p>
        );
    }

    return (
        <div className="grid gap-4">
            {posts.map((post) => {
                return (
                <PostCard 
                key={post.id}
                post={post}
                onEdit={onEdit}
                onPatchEdit={onPatchEdit}
                onDelete={onDelete}
                />
                );
            })}
        </div>
    );
};

export default PostList;
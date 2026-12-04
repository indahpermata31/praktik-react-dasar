import Button from "../Elements/Button";

const PostCard = ({ post, onEdit, onPatchEdit, onDelete }) => {
  return (
    <div className="bg-white p-5 rounded-lg shadow-md">
      <h3 className="text-lg font-bold mb-2">{post.title}</h3>
      <p className="text-gray-600 mb-4">{post.body}</p>

      <div className="flex gap-2 flex-wrap">
        <Button 
        className="bg-amber-400" 
        onClick={() => onEdit(post)}
        >
          Edit (PUT)
        </Button>

        <Button 
        className="bg-blue-600" 
        onClick={() => onPatchEdit(post)}
        >
          Edit Judul (PATCH)
        </Button>

        <Button 
        className="bg-red-600" 
        onClick={() => onDelete(post.id)}
        >
          Hapus
        </Button>
      </div>
    </div>
  );
};

export default PostCard;

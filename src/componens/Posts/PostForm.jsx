import Button from "../Elements/Button";

const PostForm = ({
  editingPost,
  editingMode,
  register,
  errors,
  isSubmitting,
  onsubmit,
  onCancel,
}) => {
  return (
    <form
      onSubmit={onsubmit}
      className="bg-white p-6 rounded-lg shadow-md mb-6"
    >
      <h2 className="text-xl font-bold mb-4">
        {editingPost ? "Edit Berita" : "Tambah Berita"}
      </h2>

      {/* input judul */}
      <div className="mb-4">
        <label className="block mb-2">Tambah Berita</label>
        <input
          type="text"
          {...register("title")}
          className="w-full border p-2 rounded"
          placeholder="Masukkan Judul Berita"
        />

        {errors.title && (
          <p className="text-red-500 text-sm">{errors.title.message}</p>
        )}
      </div>

      {/* input isi berita */}
      {editingMode !== "patch" && (
        <div className="mb-4">
          <label className="block mb-2">Isi Berita</label>
          <textarea
            {...register("body")}
            className="w-full border p-2 rounded"
            placeholder="Masukkan isi berita"
            rows="4"
          />
          {errors.body && (
            <p className="text-red-500 text-sm">{errors.body.message}</p>
          )}
        </div>
      )}

      <div className="flex gap-2">
        <Button type="submit" disabled={isSubmitting} className="bg-blue-600">
          {isSubmitting
            ? "menyimpan..."
            : editingPost
              ? "Simpan Perubahan"
              : "Tambah Berita"}
        </Button>

        {editingPost && (
          <Button type="button" onClick={onCancel}>
            Batal
          </Button>
        )}
      </div>
    </form>
  );
};

export default PostForm;

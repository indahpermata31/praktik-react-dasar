import { z } from "zod";

export const postSchema = z.object({  // z.object -> membuat aturan validasi object
    title: z.string() // title -> harus berupa string
    .min(3, "judul minimal 3 karakter")
    .max(100, "judul maksimal 100 karakter"), 

    body: z.string()
    .min(10, "isi postingan minimal 10 karakter")
});
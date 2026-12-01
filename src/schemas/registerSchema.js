import { z } from "zod";


export const registerSchema = z.object({ // artinya kita membuat aturan untuk sebuah object yang memiliki beberapa properti
fullname: z
.string() // artinya nilai fullname harus berupa string atau teks
.min(5, "Nama lengkap wajib diisi"), // artinya panjang teks minimal 1 karakter

email: z
.string()
.email("Format email tidak valid"), // memeriksa apakah format email sesuai

password: z
.string()
.min(8, "Password minimal 8 karakter"),

confirmPassword: z
.string()
.min(1, "Konfirmasi password wajib diisi"),

}).refine((data) => data.password === data.confirmPassword, { // refine() digunakan untuk membuat aturan validasi khusus, dalam kasus ini kita membandingkan password dengan confirm password, kalau keduanya berbeda,Zod memberikan pesan error pada bagian confirmPassword.
    message: "Konfirmasi password tidak sama",
    path: ["confirmPassword"],
});
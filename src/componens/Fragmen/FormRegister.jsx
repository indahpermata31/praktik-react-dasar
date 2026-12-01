import InputForm from "../Elements/input";
import Button from "../Elements/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../schemas/registerSchema";

const FormRegister = () => {
    const {
        register, //menghubungkan input dengan react hook form
        handleSubmit, // mengelola proses submit
        reset,
        formState: {
            errors, // menampung kesalahan input
            isSubmitting, // apa fungsi isSubmitting?, true: form sedang menjalankan proses submit, false: proses submit sudah selesai atau belum dimulai
        } 
    } = useForm({ 
        resolver: zodResolver(registerSchema), // react hook form menggunakan aturan validasi yang sudah kita buat di registerSchema.js
        mode: "onBlur", // validasi dijalankan ketika pengguna selesai mengisi input dan berpindah dari input tersebut

        defaultValues: { // menentukan nilai awal form
            fullname: "", // nama awal kosong
            email: "", // email awal kosong
            password: "", // email awal kosong
            confirmPassword: "", // konfirmasi awal kosong
        }
    });

    const onSubmit = async (data) => { // async -> membuat fungsi dapat menjalankan operasi asynchronous
        try {
        await new Promise((resolve) => setTimeout(resolve, 1500)); // await -> menunggu proses selesai, promise -> mempresentasikan proses asynchronous, setTimeout -> memberikan jeda 1,5 detik untuk simulasi
        
        console.log({
            fullname: data.fullname,
            email: data.email
        });

        alert("Registrasi berhasil!"); // kita mengubah state menjadi pesan keberhasilan.
        reset(); // mengembalikan form ke nilai awal setelah proses berhasil

        } catch (error) {
            console.error("registrasi gagal:", error)
            alert("Registrasi gagal. silakan coba lagi.");
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}> 
        <div className="mb-4">
        <InputForm 
        label="Fullname" 
        type="text" 
        placeholder="insert your name here..." 
        name="fullname"
        error={errors.fullname?.message}  // menampilkan pesan error
        {...register("fullname")}
        />
        </div>
        
        <div className="mb-4">
        <InputForm 
        label="Email" 
        type="email" 
        placeholder="example@gmail.com" 
        name="email"
        error={errors.email?.message}
        {...register("email")}
        />
        </div>

        <div className="mb-4">
        <InputForm 
        label="Password" 
        type="password" 
        placeholder="***" 
        name="password"
        error={errors.password?.message}
        {...register("password")}
        />
        </div>

        <div className="mb-4">
        <InputForm 
        label="Confirm Password" 
        type="password" 
        placeholder="***" 
        name="confirmPassword"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
        />
        </div>

        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="bg-blue-600 w-full">
            {isSubmitting ? "processing..." : "Register"}
        </Button>
        </form>
    );
}

export default FormRegister;

//  <form onSubmit={handleSubmit(onSubmit)}>  -> karena ketika tombol submit ditekan, handleSubmit akan mengambil data dari input dan meneruskan ke onSubmit
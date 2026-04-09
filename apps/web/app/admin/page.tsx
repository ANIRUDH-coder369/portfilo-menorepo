"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import z, { ZodType } from "zod"
import { useAdminLoginMutation } from "../../redux/api/adminLogin.api"
import { ADMIN_LOGIN_REQUEST } from "@repo/types"

const page = () => {
    const [add] = useAdminLoginMutation()
    const router = useRouter()

    const adminSchema = z.object({
        email: z.string().min(1),
        password: z.string().min(1)
    }) satisfies ZodType<ADMIN_LOGIN_REQUEST>

    const { handleSubmit, register } =
        useForm<ADMIN_LOGIN_REQUEST>({
            defaultValues: {
                email: "",
                password: ""
            },
            resolver: zodResolver(adminSchema)
        })

    const login = async (jack: ADMIN_LOGIN_REQUEST) => {
        try {
            await add(jack).unwrap()
            router.push("/AdminPanel")
        } catch (error) {
            console.log(error)
        }
    }


    return (
        <>
            <div className="container">
                <form
                    onSubmit={handleSubmit(login)}
                    className="card login-card"
                >
                    <h2>Admin Login</h2>

                    <input
                        type="email"
                        {...register("email")}
                        placeholder="Email"
                        className="input"
                    />

                    <input
                        type="password"
                        {...register("password")}
                        placeholder="Password"
                        className="input"
                    />

                    <button type="submit" className="btn login-btn">
                        Login
                    </button>

                </form>
            </div>

            {/* CSS */}
            <style jsx>{`
        .container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #4e73df, #1cc88a);
          font-family: Arial, sans-serif;
        }

        .card {
          background: white;
          padding: 30px;
          border-radius: 12px;
          width: 350px;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        h2 {
          text-align: center;
          margin-bottom: 10px;
        }

        .input {
          padding: 10px;
          border-radius: 6px;
          border: 1px solid #ccc;
          outline: none;
        }

        .input:focus {
          border-color: #4e73df;
        }

        .btn {
          padding: 10px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
          color: white;
          transition: 0.3s;
        }

        .login-btn {
          background: #4e73df;
        }

        .login-btn:hover {
          background: #2e59d9;
        }
      `}</style>
        </>
    )
}

export default page

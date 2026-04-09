"use client"


import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import z, { ZodType } from "zod"
import { useAddinputMutation, useDelteInputMutation, useGetInputQuery, useUpdateInputMutation } from "../../../redux/api/headline.apis"
import { INPUT_CREATE, INPUT_DELETE } from "@repo/types"

const input02 = () => {
    const [kite] = useAddinputMutation()
    const { data } = useGetInputQuery()
    const [laptop] = useUpdateInputMutation()
    const [chai] = useDelteInputMutation()

    const [select, setSelect] = useState<number | null>(null)

    const inputSchema = z.object({
        name: z.string().min(1),
        head: z.string().min(1),
        input01: z.string().min(1),
        input02: z.string().min(1),
        input03: z.string().min(1)
    }) satisfies ZodType<INPUT_CREATE>

    const { handleSubmit, reset, register } =
        useForm<INPUT_CREATE>({
            defaultValues: {
                name: "",
                head: "",
                input01: "",
                input02: "",
                input03: ""
            },
            resolver: zodResolver(inputSchema)
        })

    const handleInput = async (jack: INPUT_CREATE) => {
        try {
            if (select) {
                await laptop({ ...jack, id: select }).unwrap()
            } else {
                await kite(jack).unwrap()
            }
            reset()
            setSelect(null)
        } catch (error) {
            console.log(error)
        }
    }

    const handleReturen = (data: any) => {
        reset({
            name: data.name,
            head: data.headline,
            input01: data.input01,
            input02: data.input02,
            input03: data.input03
        })
    }

    const handleDelete = async (data: INPUT_DELETE) => {
        try {
            await chai(data).unwrap()
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <div className="container">
                <form
                    onSubmit={handleSubmit(handleInput)}
                    className="card form-card"
                >
                    <input {...register("name")} placeholder="Name" className="input" />
                    <input
                        {...register("head")}
                        placeholder="Headline"
                        className="input"
                    />
                    <input
                        {...register("input01")}
                        placeholder="Input 01"
                        className="input"
                    />
                    <input
                        {...register("input02")}
                        placeholder="Input 02"
                        className="input"
                    />
                    <input
                        {...register("input03")}
                        placeholder="Input 03"
                        className="input"
                    />

                    <button
                        type="submit"
                        className={select ? "btn update-btn" : "btn add-btn"}
                    >
                        {select ? "UPDATE" : "ADD"}
                    </button>
                </form>

                <div className="list">
                    {data &&
                        data.result?.map((item: any) => (
                            <div key={item._id} className="card">
                                <h4>{item.name}</h4>
                                <h4>{item.headline}</h4>
                                <h4>{item.input01}</h4>
                                <h4>{item.input02}</h4>
                                <h4>{item.input03}</h4>

                                <div className="btn-group">
                                    <button
                                        className="btn edit-btn"
                                        onClick={() => {
                                            handleReturen(item)
                                            setSelect(item.id as number)
                                        }}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn delete-btn"
                                        onClick={() =>
                                            handleDelete({ id: item.id as number })
                                        }
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                </div>
            </div>

            {/* CSS */}
            <style jsx>{`
        .container {
          max-width: 850px;
          margin: 40px auto;
          padding: 20px;
          font-family: Arial, sans-serif;
        }

        .card {
          background: #ffffff;
          padding: 20px;
          margin-bottom: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .form-card {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .input {
          padding: 10px;
          border-radius: 6px;
          border: 1px solid #ccc;
          outline: none;
        }

        .input:focus {
          border-color: #007bff;
        }

        .btn {
          padding: 8px 14px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          color: white;
          font-weight: bold;
          transition: 0.3s;
        }

        .add-btn {
          background: #28a745;
        }

        .add-btn:hover {
          background: #218838;
        }

        .update-btn {
          background: #007bff;
        }

        .update-btn:hover {
          background: #0056b3;
        }

        .edit-btn {
          background: #ffc107;
          color: black;
        }

        .edit-btn:hover {
          background: #e0a800;
        }

        .delete-btn {
          background: #dc3545;
        }

        .delete-btn:hover {
          background: #c82333;
        }

        .btn-group {
          margin-top: 10px;
          display: flex;
          gap: 10px;
        }

        .list {
          margin-top: 30px;
        }
      `}</style>
        </>
    )
}

export default input02

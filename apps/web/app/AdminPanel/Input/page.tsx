"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import z, { ZodType } from "zod"
import { useCreateInputMutation, useDeleteInputMutation, useGetInputQuery, useUpdateInputMutation } from "../../../redux/api/input.apis"
import { INPUT_CREATE_REQUEST, INPUT_DELETE_REQUEST } from "@repo/types"

const input = () => {
    const [bag] = useCreateInputMutation()
    const { data } = useGetInputQuery()
    const [laptop] = useUpdateInputMutation()
    const [bottle] = useDeleteInputMutation()

    const [select, setSelect] = useState<number | null>(null)

    const createSchema = z.object({
        input01: z.string().min(1),
        text01: z.string().min(1),
        input02: z.string().min(1),
        text02: z.string().min(1),
        input03: z.string().min(1),
        text03: z.string().min(1),
    }) satisfies ZodType<INPUT_CREATE_REQUEST>

    const { handleSubmit, reset, register } =
        useForm<INPUT_CREATE_REQUEST>({
            defaultValues: {
                input01: "",
                text01: "",
                input02: "",
                text02: "",
                input03: "",
                text03: "",
            },
            resolver: zodResolver(createSchema)
        })

    const handleRegister = async (jack: INPUT_CREATE_REQUEST) => {
        try {
            if (select) {
                await laptop({ ...jack, id: select }).unwrap()
            } else {
                await bag(jack).unwrap()
            }
            reset()
            setSelect(null)
        } catch (error) {
            console.log(error)
        }
    }

    const handleBottle = async (jack: INPUT_DELETE_REQUEST) => {
        try {
            await bottle(jack).unwrap()
        } catch (error) {
            console.log(error)
        }
    }

    const returnValue = (data: any) => {
        reset({
            input01: data.input01,
            text01: data.text01,
            text02: data.text02,
            text03: data.text03,
            input02: data.input02,
            input03: data.input03
        })
    }

    return (
        <>
            <div className="container">
                <form
                    onSubmit={handleSubmit(handleRegister)}
                    className="card form-card"
                >
                    <input
                        type="text"
                        {...register("input01")}
                        placeholder="Input 01"
                        className="input"
                    />
                    <input
                        type="text"
                        {...register("text01")}
                        placeholder="Input 01"
                        className="input"
                    />
                    <input
                        type="text"
                        {...register("input02")}
                        placeholder="Input 02"
                        className="input"
                    />
                    <input
                        type="text"
                        {...register("text02")}
                        placeholder="Input 02"
                        className="input"
                    />
                    <input
                        type="text"
                        {...register("input03")}
                        placeholder="Input 03"
                        className="input"
                    />
                    <input
                        type="text"
                        {...register("text03")}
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
                                <h5>{item.input01}</h5>
                                <h5>{item.text01}</h5>
                                <h5>{item.input02}</h5>
                                <h5>{item.text02}</h5>
                                <h5>{item.input03}</h5>
                                <h5>{item.text03}</h5>

                                <div className="btn-group">
                                    <button
                                        className="btn edit-btn"
                                        onClick={() => {
                                            returnValue(item)
                                            setSelect(item.id as number)
                                        }}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn delete-btn"
                                        onClick={() =>
                                            handleBottle({ id: item.id as number })
                                        }
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                </div>
            </div>

            {/* CSS Inside Component */}
            <style jsx>{`
        .container {
          max-width: 800px;
          margin: 40px auto;
          padding: 20px;
          font-family: Arial, sans-serif;
        }

        .card {
          background: #ffffff;
          padding: 20px;
          margin-bottom: 20px;
          border-radius: 10px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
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
          background-color: #28a745;
        }

        .add-btn:hover {
          background-color: #218838;
        }

        .update-btn {
          background-color: #007bff;
        }

        .update-btn:hover {
          background-color: #0056b3;
        }

        .edit-btn {
          background-color: #ffc107;
          color: black;
        }

        .edit-btn:hover {
          background-color: #e0a800;
        }

        .delete-btn {
          background-color: #dc3545;
        }

        .delete-btn:hover {
          background-color: #c82333;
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

export default input

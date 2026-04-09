"use client"


import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import z, { ZodType } from "zod"
import { useAddMutation, useGetQuery, useRemoveMutation, useUpdateMutation } from "../../../redux/api/infromation.apis"
import { INFROMATION_CREATE, INFROMATION_REMOVE } from "@repo/types"

const infromation = () => {
    const [kite] = useAddMutation()
    const { data } = useGetQuery()
    const [laptop] = useUpdateMutation()
    const [remove] = useRemoveMutation()

    const [select, setSelect] = useState<string | null>(null)

    const infroamtionSchema = z.object({
        text: z.string().min(1),
        yearExperience: z.string().min(1),
        projectComplete: z.string().min(1),
        technologies: z.string().min(1),
        happyClient: z.string().min(1)
    }) satisfies ZodType<INFROMATION_CREATE>

    const { handleSubmit, reset, register } =
        useForm<INFROMATION_CREATE>({
            defaultValues: {
                text: "",
                yearExperience: "",
                projectComplete: "",
                technologies: "",
                happyClient: ""
            },
            resolver: zodResolver(infroamtionSchema)
        })

    const handleCreate = async (jack: INFROMATION_CREATE) => {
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
            text: data.text,
            yearExperience: data.yearExperience,
            projectComplete: data.projectComplete,
            technologies: data.technologies,
            happyClient: data.happyClient
        })
    }

    const handleDelete = async (jack: INFROMATION_REMOVE) => {
        try {
            await remove(jack).unwrap()
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <div className="container">
                <form
                    onSubmit={handleSubmit(handleCreate)}
                    className="card form-card"
                >
                    <input {...register("text")} placeholder="Text" className="input" />
                    <input
                        {...register("yearExperience")}
                        placeholder="Year Experience"
                        className="input"
                    />
                    <input
                        {...register("projectComplete")}
                        placeholder="Project Complete"
                        className="input"
                    />
                    <input
                        {...register("technologies")}
                        placeholder="Technologies"
                        className="input"
                    />
                    <input
                        {...register("happyClient")}
                        placeholder="Happy Client"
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
                        data.result.map((item: any) => (
                            <div key={item._id} className="card">
                                <h5>{item.text}</h5>
                                <h5>{item.yearExperience}</h5>
                                <h5>{item.projectComplete}</h5>
                                <h5>{item.technologies}</h5>
                                <h5>{item.happyClient}</h5>

                                <div className="btn-group">
                                    <button
                                        className="btn edit-btn"
                                        onClick={() => {
                                            handleReturen(item)
                                            setSelect(item.id)
                                        }}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn delete-btn"
                                        onClick={() =>
                                            handleDelete({ id: item.id })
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
          max-width: 900px;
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

export default infromation

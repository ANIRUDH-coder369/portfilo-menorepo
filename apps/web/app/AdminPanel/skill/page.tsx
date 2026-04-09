"use client"


import { SKILL_CREATE, SKILL_DELETE } from "@repo/types"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import z, { ZodType } from "zod"
import { useAddSkillMutation, useDeleteSkillMutation, useGetSkillQuery, useUpdateSkillMutation } from "../../../redux/api/skill.apis"

const Project = () => {
    const [bag] = useAddSkillMutation()
    const { data } = useGetSkillQuery()
    const [kite] = useUpdateSkillMutation()
    const [laptop] = useDeleteSkillMutation()

    const [select, setSelect] = useState<number | null>(null)

    const projectSchema = z.object({
        skill: z.string().min(1)
    }) satisfies ZodType<SKILL_CREATE>

    const { handleSubmit, register, reset } =
        useForm<SKILL_CREATE>({
            defaultValues: {
                skill: ""
            },
            resolver: zodResolver(projectSchema)
        })

    const handleCreate = async (jack: SKILL_CREATE) => {
        try {
            if (select) {
                await kite({ ...jack, id: select }).unwrap()
            } else {
                await bag(jack).unwrap()
            }
            reset()

        } catch (error) {
            console.log(error)
        }
    }

    const value_reset = (data: any) => {
        reset({
            skill: data.skill
        })
    }

    const handleDelete = async (jack: SKILL_DELETE) => {
        try {
            await laptop(jack).unwrap()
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

                    <input
                        {...register("skill")}
                        placeholder="skill"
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
                                <h5>{item.skill}</h5>

                                <div className="btn-group">
                                    <button
                                        className="btn edit-btn"
                                        onClick={() => {
                                            value_reset(item)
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

export default Project

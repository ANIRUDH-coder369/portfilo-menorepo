"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import z, { ZodType } from "zod"
import { useCreateMessageMutation, useDeleteMessageMutation, useReadMessageQuery, useUpdateMessageMutation } from "../../../redux/api/Message.apis"
import { CREATE_MESSAGE_REQUEST, DELETE_MESSAGE_REQUEST } from "@repo/types"

const page = () => {

    const [select, setSelect] = useState<number | null>(null)

    const [add] = useCreateMessageMutation()
    const { data } = useReadMessageQuery()
    const [bottle] = useUpdateMessageMutation()
    const [laptop] = useDeleteMessageMutation()

    const createMessageSchema = z.object({
        name: z.string().min(1),
        email: z.string().min(1),
        subject: z.string().min(1),
        issue: z.string().min(1)
    }) satisfies ZodType<CREATE_MESSAGE_REQUEST>

    const { register, reset, handleSubmit } = useForm<CREATE_MESSAGE_REQUEST>({
        defaultValues: {
            name: "",
            email: "",
            subject: "",
            issue: ""
        },
        resolver: zodResolver(createMessageSchema)
    })

    const handleCreate = async (jack: CREATE_MESSAGE_REQUEST) => {
        try {

            if (select) {
                await bottle({ ...jack, id: select }).unwrap()
                setSelect(null)
            } else {
                await add(jack).unwrap()
            }

            reset()

        } catch (error) {
            console.log(error)
        }
    }

    const handleReturen_Value = (kite: any) => {
        reset({
            name: kite.name,
            email: kite.email,
            subject: kite.subject,
            issue: kite.issue,
        })
    }

    const handledelete = async (jack: DELETE_MESSAGE_REQUEST) => {
        try {
            await laptop(jack).unwrap()
        } catch (error) {
            console.log(error)
        }
    }

    return <>


        <div style={styles.container}>

            {/* FORM */}

            <form onSubmit={handleSubmit(handleCreate)} style={styles.form}>

                <input type="text" {...register("name")} placeholder="Name" style={styles.input} />

                <input type="text" {...register("email")} placeholder="Email" style={styles.input} />

                <input type="text" {...register("subject")} placeholder="Subject" style={styles.input} />

                <textarea {...register("issue")} placeholder="Message" style={styles.textarea} />

                <button type="submit" style={styles.submitBtn}>
                    {select ? "Update" : "Add"}
                </button>

            </form>


            {/* MESSAGE CARDS */}

            <div style={styles.cardGrid}>

                {data && data.result?.map(item => (

                    <div key={item.id} style={styles.card}>

                        <h3 style={styles.title}>{item.name}</h3>

                        <p><b>Email:</b> {item.email}</p>
                        <p><b>Subject:</b> {item.subject}</p>
                        <p><b>Message:</b> {item.issue}</p>

                        <div style={styles.buttonRow}>

                            <button
                                onClick={() => {
                                    handleReturen_Value(item)
                                    setSelect(item.id as number)
                                }}
                                style={styles.editBtn}
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => handledelete({ id: item.id as number })}
                                style={styles.deleteBtn}
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    </>

}


/* ================= CSS SECTION ================= */

const styles = {

    container: {
        padding: "40px 90px",
        background: "#f1f3f6",
        minHeight: "100vh"
    },

    form: {
        background: "white",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        marginBottom: "40px",
        display: "grid",
        gridTemplateColumns: "repeat(2,1fr)",
        gap: "20px",
        maxWidth: "900px",
        marginInline: "auto"
    },

    input: {
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid #ddd",
        fontSize: "14px"
    },

    textarea: {
        gridColumn: "span 2",
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid #ddd",
        fontSize: "14px",
        minHeight: "80px"
    },

    submitBtn: {
        gridColumn: "span 2",
        background: "#2874f0",
        color: "white",
        padding: "14px",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold"
    },

    cardGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))",
        gap: "25px"
    },

    card: {
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
    },

    title: {
        marginBottom: "10px",
        color: "#2874f0"
    },

    buttonRow: {
        marginTop: "15px",
        display: "flex",
        gap: "10px"
    },

    editBtn: {
        background: "#ffe500",
        border: "none",
        padding: "8px 14px",
        borderRadius: "6px",
        cursor: "pointer"
    },

    deleteBtn: {
        background: "#ff4d4f",
        color: "white",
        border: "none",
        padding: "8px 14px",
        borderRadius: "6px",
        cursor: "pointer"
    }

}

export default page

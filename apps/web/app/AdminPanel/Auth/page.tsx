"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import z, { ZodType } from "zod"
import { usePhoneDeleteMutation, usePhoneGetQuery, usePhonePostMutation, usePhoneUpdateMutation } from "../../../redux/api/auth.apis"
import { PHONEDELETE_REQUEST, PHONEPOST_REQUEST } from "@repo/types"

const adminPanel = () => {

    const [select, setSelect] = useState<string | null>(null)

    const [data] = usePhonePostMutation()
    const { data: jack } = usePhoneGetQuery()
    const [kite] = usePhoneUpdateMutation()
    const [headphone] = usePhoneDeleteMutation()

    const phonePostSchema = z.object({
        email: z.string().min(1),
        phone: z.string().min(1),
        location: z.string().min(1),
        link01: z.string().min(1),
        link02: z.string().min(1),
    }) satisfies ZodType<PHONEPOST_REQUEST>

    const { reset, handleSubmit, register } = useForm<PHONEPOST_REQUEST>({
        defaultValues: {
            email: '',
            phone: '',
            location: "",
            link01: "",
            link02: "",
        },
        resolver: zodResolver(phonePostSchema)
    })

    const handlePost = async (jack: PHONEPOST_REQUEST) => {
        try {

            if (select) {
                await kite({ ...jack, id: select }).unwrap()
                setSelect(null)
            } else {
                await data(jack).unwrap()
            }

            reset()

        } catch (error) {
            console.log(error)
        }
    }

    const handlereset = (jack: any) => {
        reset({
            email: jack.email,
            phone: jack.phone,
            location: jack.location,
            link01: jack.link01,
            link02: jack.link02,
        })
    }

    const handleDelete = async (data: PHONEDELETE_REQUEST) => {
        try {
            await headphone(data).unwrap()
        } catch (error) {
            console.log(error)
        }
    }

    return (

        <div style={styles.container}>

            {/* FORM */}

            <form onSubmit={handleSubmit(handlePost)} style={styles.form}>

                <input {...register("email")} placeholder="Email" style={styles.input} />

                <input {...register("phone")} placeholder="Phone" style={styles.input} />

                <input {...register("location")} placeholder="Location" style={styles.input} />

                <input {...register("link01")} placeholder="Link 01" style={styles.input} />

                <input {...register("link02")} placeholder="Link 02" style={styles.input} />

                <button type="submit" style={styles.submitBtn}>
                    {select ? "Update" : "Submit"}
                </button>

            </form>


            {/* CARDS */}

            <div style={styles.cardGrid}>

                {jack && jack.result.map(item => (

                    <div key={item.id} style={styles.card}>

                        <h3 style={styles.title}>{item.email}</h3>

                        <p><b>Phone:</b> {item.phone}</p>
                        <p><b>Location:</b> {item.location}</p>
                        <p><b>Link 01:</b> {item.link01}</p>
                        <p><b>Link 02:</b> {item.link02}</p>

                        <div style={styles.buttonRow}>

                            <button
                                onClick={() => {
                                    handlereset(item)
                                    setSelect(item.id as string)
                                }}
                                style={styles.editBtn}
                            >
                                Update
                            </button>

                            <button
                                onClick={() => handleDelete({ id: item.id as string })}
                                style={styles.deleteBtn}
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    )
}


/* ================= CSS ================= */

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

export default adminPanel

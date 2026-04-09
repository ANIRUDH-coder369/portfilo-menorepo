"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import z, { ZodType } from "zod"
import { useAddAboutMutation, useAddDeleteMutation, useAddUpdateMutation, useGetAboutQuery } from "../../../redux/api/about.apis"
import { ABOUT_CREATE_REQUEST, ABOUT_DELETE_REQUEST } from "@repo/types"

const page = () => {

    const [kite] = useAddAboutMutation()
    const { data } = useGetAboutQuery()
    const [laptop] = useAddUpdateMutation()
    const [bag] = useAddDeleteMutation()

    const [select, setSelect] = useState<string | null>(null)

    const aboutSchema = z.object({
        bio: z.string().min(1),
        education: z.string().min(1),
        dateofBirth: z.string().min(1),
        location: z.string().min(1),
        email: z.string().min(1),
        phone: z.string().min(1),
        language: z.string().min(1)
    }) satisfies ZodType<ABOUT_CREATE_REQUEST>

    const { handleSubmit, reset, register } = useForm<ABOUT_CREATE_REQUEST>({
        defaultValues: {
            bio: '',
            dateofBirth: '',
            education: '',
            language: '',
            email: '',
            location: '',
            phone: ''
        },
        resolver: zodResolver(aboutSchema)
    })

    const handleCreate = async (jack: ABOUT_CREATE_REQUEST) => {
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

    const handleReset = (data: any) => {
        reset({
            bio: data.bio,
            dateofBirth: data.dateofBirth,
            education: data.education,
            language: data.language,
            email: data.email,
            location: data.location,
            phone: data.phone
        })
    }

    const handleDelete = async (jack: ABOUT_DELETE_REQUEST) => {
        try {
            await bag(jack).unwrap()
        } catch (error) {
            console.log(error)
        }
    }

    return (

        <div style={styles.container}>

            {/* FORM */}

            <form onSubmit={handleSubmit(handleCreate)} style={styles.form}>

                <input {...register("bio")} placeholder="Bio" style={styles.input} />
                <input {...register("dateofBirth")} placeholder="Date of Birth" style={styles.input} />
                <input {...register("education")} placeholder="Education" style={styles.input} />
                <input {...register("language")} placeholder="Language" style={styles.input} />
                <input {...register("email")} placeholder="Email" style={styles.input} />
                <input {...register("location")} placeholder="Location" style={styles.input} />
                <input {...register("phone")} placeholder="Phone" style={styles.input} />

                <button type="submit" style={styles.submitBtn}>
                    {select ? "Update" : "Add"}
                </button>

            </form>


            {/* CARDS */}

            <div style={styles.cardGrid}>

                {data && data.result?.map(item => (

                    <div key={item?.id} style={styles.card}>

                        <h3 style={styles.title}>{item?.bio}</h3>

                        <p><b>DOB:</b> {item?.dateofBirth}</p>
                        <p><b>Education:</b> {item?.education}</p>
                        <p><b>Language:</b> {item?.language}</p>
                        <p><b>Email:</b> {item?.email}</p>
                        <p><b>Location:</b> {item?.location}</p>
                        <p><b>Phone:</b> {item?.phone}</p>

                        <div style={styles.buttonRow}>

                            <button
                                onClick={() => {
                                    handleReset(item)
                                    setSelect(item?.id as string)
                                }}
                                style={styles.editBtn}
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => handleDelete({ id: item?.id as string })}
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
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        transition: "0.2s"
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

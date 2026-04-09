import { eq } from "drizzle-orm"
import db from "./config/db"
import bcryptjs from "bcryptjs"
import dotenv from "dotenv"
import { admim } from "./model"
dotenv.config()

const SEED_ADMIN_NAME = process.env.SEED_ADMIN_NAME as string
const SEED_ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL as string
const SEED_ADMIN_MOBILE = process.env.SEED_ADMIN_MOBILE as string
const SEED_ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD as string
// const SEED_ADMIN_ROLE = process.env.SEED_ADMIN_ROLE as string

export const seedAmin = async () => {
    try {
        const [result] = await db.select().from(admim).where(eq(admim.email, SEED_ADMIN_EMAIL))
        if (result) {
            console.log("admin already exist")
            process.exit()
        }
        const hashpass = await bcryptjs.hash(SEED_ADMIN_PASSWORD, 10)
        await db.insert(admim).values({
            name: SEED_ADMIN_NAME,
            email: SEED_ADMIN_EMAIL,
            mobile: SEED_ADMIN_MOBILE,
            password: hashpass,
            // role: SEED_ADMIN_ROLE
        })
        console.log("seed complete")
        process.exit()
    } catch (error) {
        console.log(error)
        process.exit()

    }

}

seedAmin()
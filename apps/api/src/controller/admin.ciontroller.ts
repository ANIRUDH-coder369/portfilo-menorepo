import { ADMIN_LOGIN_REQUEST, ADMIN_LOGIN_RESPONSE, ADMIN_LOGOUT_REQUEST, ADMIN_LOGOUT_RESPONSE } from "@repo/types"
import { Request, Response } from "express"
import db from "../config/db"
import { admim } from "../model"
import { eq } from "drizzle-orm"
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { COOKIE_NAME, JWT_KEY, NODE_ENV, PRODUCTION } from "../config/env"

export const adminLogin = async (req: Request<{}, {}, ADMIN_LOGIN_REQUEST>, res: Response<ADMIN_LOGIN_RESPONSE>) => {
    try {
        const { email, password } = req.body
        const [result] = await db.select().from(admim).where(eq(admim.email, email))
        if (!result) {
            return res.status(401).json({ MESSAGE: "invalid credentials" })
        }

        const verify = await bcrypt.compare(password, result.password)

        if (!verify) {
            return res.status(401).json({ MESSAGE: "invalid credentials" })
        }

        const token = jwt.sign({ id: result.id }, JWT_KEY, { expiresIn: "1d" })
        res.cookie(COOKIE_NAME, token, {
            httpOnly: true,
            maxAge: 1000 * 60 * 60 * 24,
            secure: NODE_ENV === PRODUCTION
        })
        res.status(200).json({
            MESSAGE: "login success", result: {
                id: result.id,
                email: result.email,
                mobile: result.mobile,
                name: result.name,

            }
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({ MESSAGE: "unable to login server error" })
    }
}

export const adminLogout = (req: Request<{}, {}, ADMIN_LOGOUT_REQUEST>, res: Response<ADMIN_LOGOUT_RESPONSE>) => {
    try {
        res.clearCookie(COOKIE_NAME)
        res.status(200).json({ MESSAGE: "logout success" })
    } catch (error) {
        console.log(error)
        res.status(500).json({ MESSAGE: "unable to logout server error" })
    }
}
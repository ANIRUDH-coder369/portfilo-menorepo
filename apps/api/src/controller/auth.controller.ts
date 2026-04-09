import { COMMON_RESPONSE, PHONEDELETE_REQUEST, PHONEGET_RESPONSE, PHONEPOST_REQUEST, PHONEUPDATE_REQUEST } from "@repo/types";
import { Request, Response } from "express";
import db from "../config/db";
import { auth } from "../model";
import { eq } from "drizzle-orm";


export const phonePost = async (req: Request<{}, {}, PHONEPOST_REQUEST>, res: Response<COMMON_RESPONSE>) => {
    try {
        const { email, phone, location, link01, link02 } = req.body

        await db.insert(auth).values({ email, phone, location, link01, link02 })
        res.status(200).json({ message: "success" })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: 'error' })
    }
}

export const phoneGet = async (req: Request<{}, {}, void>, res: Response<PHONEGET_RESPONSE>) => {
    try {
        const result = await db.select().from(auth)
        res.status(200).json({ message: 'success', result })
    } catch (error) {
        console.log('error');
    }
}

export const phoneUpdate = async (req: Request<{ cid: number }, {}, PHONEUPDATE_REQUEST>, res: Response<COMMON_RESPONSE>) => {
    try {
        const cid = Number(req.params.cid);

        const { email, phone, location, link01, link02 } = req.body

        await db.update(auth).set({ email, phone, location, link01, link02 }).where(eq(auth.id, cid))


        res.status(200).json({ message: "phoneUpdate success" })
    } catch (error) {
        console.log('db connecr');
        res.status(400).json({ message: "error" })
    }
}

export const phoneDelete = async (req: Request<{ cid: number }, {}, PHONEDELETE_REQUEST>, res: Response<COMMON_RESPONSE>) => {
    try {
        const cid = Number(req.params.cid);

        await db.delete(auth).where(eq(auth.id, cid))
        res.status(200).json({ message: 'phoneDelete success' })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: 'error' })
    }
}
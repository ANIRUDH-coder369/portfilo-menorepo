import { Request, Response } from "express";
import { infromation, Message } from "../model";
import db from "../config/db";
import { eq } from "drizzle-orm";
import { COMMON_RESPONSE, CREATE_MESSAGE_REQUEST, DELETE_MESSAGE_REQUEST, READ_MESSAGE_RESPONSE, UPDATE_MESSAGE_REQUEST } from "@repo/types";



export const messagePost = async (req: Request<{}, {}, CREATE_MESSAGE_REQUEST>, res: Response<COMMON_RESPONSE>) => {
    try {
        const { email, issue, name, subject } = req.body

        await db.insert(Message).values({ email, issue, name, subject })
        res.status(200).json({ message: "success" })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: 'error' })
    }
}

export const messageGet = async (req: Request<{}, {}, void>, res: Response<READ_MESSAGE_RESPONSE>) => {
    try {
        const result = await db.select().from(Message)
        res.status(200).json({ message: 'success', result })
    } catch (error) {
        console.log('error');
    }
}

export const messageUpdate = async (req: Request<{ cid: number }, {}, UPDATE_MESSAGE_REQUEST>, res: Response<COMMON_RESPONSE>) => {
    try {
        const cid = Number(req.params.cid);

        const { email, issue, name, subject } = req.body

        await db.update(Message).set({ email, issue, name, subject }).where(eq(Message.id, cid))


        res.status(200).json({ message: "phoneUpdate success" })
    } catch (error) {
        console.log('db connecr');
        res.status(400).json({ message: "error" })
    }
}

export const messageDelete = async (req: Request<{ cid: number }, {}, DELETE_MESSAGE_REQUEST>, res: Response<COMMON_RESPONSE>) => {
    try {
        const cid = Number(req.params.cid);

        await db.delete(Message).where(eq(Message.id, cid))
        res.status(200).json({ message: 'phoneDelete success' })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: 'error' })
    }
}
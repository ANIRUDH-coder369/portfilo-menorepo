import { COMMON_RESPONSE, INPUT_CREATE_REQUEST, INPUT_DELETE_REQUEST, INPUT_GET_RESPONSE, INPUT_UPDATE_REQUEST } from "@repo/types";
import { Request, Response } from "express";
import db from "../config/db";
import { input } from "../model";
import { eq } from "drizzle-orm";




export const inputPost = async (req: Request<{}, {}, INPUT_CREATE_REQUEST>, res: Response<COMMON_RESPONSE>) => {
    try {
        const { input01, input02, input03, text01, text02, text03 } = req.body

        await db.insert(input).values({ input01, input02, input03, text01, text02, text03 })
        res.status(200).json({ message: "success" })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: 'error' })
    }
}

export const inputGet = async (req: Request<{}, {}, void>, res: Response<INPUT_GET_RESPONSE>) => {
    try {
        const result = await db.select().from(input)
        res.status(200).json({ message: 'success', result })
    } catch (error) {
        console.log('error');
    }
}

export const inputUpdate = async (req: Request<{ cid: number }, {}, INPUT_UPDATE_REQUEST>, res: Response<COMMON_RESPONSE>) => {
    try {
        const cid = Number(req.params.cid);

        const { input01, input02, input03, text01, text02, text03 } = req.body

        await db.update(input).set({ input01, input02, input03, text01, text02, text03 }).where(eq(input.id, cid))


        res.status(200).json({ message: "phoneUpdate success" })
    } catch (error) {
        console.log('db connecr');
        res.status(400).json({ message: "error" })
    }
}

export const inputDelete = async (req: Request<{ cid: number }, {}, INPUT_DELETE_REQUEST>, res: Response<COMMON_RESPONSE>) => {
    try {
        const cid = Number(req.params.cid);

        await db.delete(input).where(eq(input.id, cid))
        res.status(200).json({ message: 'phoneDelete success' })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: 'error' })
    }
}
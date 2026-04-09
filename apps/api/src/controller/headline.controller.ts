import { COMMON_RESPONSE, INPUT_CREATE, INPUT_DELETE, INPUT_GET, INPUT_UPDATE } from "@repo/types";
import { Request, Response } from "express";
import db from "../config/db";
import { eq } from "drizzle-orm";
import { headline } from "../model";



export const headlinePost = async (req: Request<{}, {}, INPUT_CREATE>, res: Response<COMMON_RESPONSE>) => {
    try {
        const { name, head, input01, input02, input03 } = req.body

        await db.insert(headline).values({ name, head, input01, input02, input03 })
        res.status(200).json({ message: "success" })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: 'error' })
    }
}

export const headlineGet = async (req: Request<{}, {}, void>, res: Response<INPUT_GET>) => {
    try {
        const result = await db.select().from(headline)
        res.status(200).json({ message: 'success', result })
    } catch (error) {
        console.log('error');
    }
}

export const headlineUpdate = async (req: Request<{ cid: number }, {}, INPUT_UPDATE>, res: Response<COMMON_RESPONSE>) => {
    try {
        const cid = Number(req.params.cid);

        const { name, head, input01, input02, input03 } = req.body

        await db.update(headline).set({ name, head, input01, input02, input03 }).where(eq(headline.id, cid))


        res.status(200).json({ message: "phoneUpdate success" })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: "error" })
    }
}

export const headlineDelete = async (req: Request<{ cid: number }, {}, INPUT_DELETE>, res: Response<COMMON_RESPONSE>) => {
    try {
        const cid = Number(req.params.cid);

        await db.delete(headline).where(eq(headline.id, cid))
        res.status(200).json({ message: 'phoneDelete success' })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: 'error' })
    }
}
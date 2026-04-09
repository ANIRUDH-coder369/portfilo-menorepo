import { COMMON_RESPONSE, INFROMATION_CREATE, INFROMATION_GET, INFROMATION_REMOVE, INFROMATION_UPDATE } from "@repo/types";
import { Request, Response } from "express";
import { infromation } from "../model";
import db from "../config/db";
import { eq } from "drizzle-orm";



export const infromationPost = async (req: Request<{}, {}, INFROMATION_CREATE>, res: Response<COMMON_RESPONSE>) => {
    try {
        const { text, happyClient, projectComplete, technologies, yearExperience } = req.body

        await db.insert(infromation).values({ text, happyClient, projectComplete, technologies, yearExperience })
        res.status(200).json({ message: "success" })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: 'error' })
    }
}

export const infromationGet = async (req: Request<{}, {}, void>, res: Response<INFROMATION_GET>) => {
    try {
        const result = await db.select().from(infromation)
        res.status(200).json({ message: 'success', result })
    } catch (error) {
        console.log('error');
    }
}

export const infromationUpdate = async (req: Request<{ cid: number }, {}, INFROMATION_UPDATE>, res: Response<COMMON_RESPONSE>) => {
    try {
        const cid = Number(req.params.cid);

        const { text, happyClient, projectComplete, technologies, yearExperience } = req.body

        await db.update(infromation).set({ text, happyClient, projectComplete, technologies, yearExperience }).where(eq(infromation.id, cid))


        res.status(200).json({ message: "phoneUpdate success" })
    } catch (error) {
        console.log('db connecr');
        res.status(400).json({ message: "error" })
    }
}

export const infromationDelete = async (req: Request<{ cid: number }, {}, INFROMATION_REMOVE>, res: Response<COMMON_RESPONSE>) => {
    try {
        const cid = Number(req.params.cid);

        await db.delete(infromation).where(eq(infromation.id, cid))
        res.status(200).json({ message: 'phoneDelete success' })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: 'error' })
    }
}
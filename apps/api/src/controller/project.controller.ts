

import { Request, Response } from "express";
import { infromation, project } from "../model";
import db from "../config/db";
import { eq } from "drizzle-orm";
import { COMMON_RESPONSE, PROJECT_CREATE, PROJECT_DELETE, PROJECT_GET, PROJECT_UPDATE } from "@repo/types";




export const projectPost = async (req: Request<{}, {}, PROJECT_CREATE>, res: Response<COMMON_RESPONSE>) => {
    try {
        const { text, link01, link02 } = req.body

        await db.insert(project).values({ text, link01, link02 })
        res.status(200).json({ message: "success" })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: 'error' })
    }
}

export const projectGet = async (req: Request<{}, {}, void>, res: Response<PROJECT_GET>) => {
    try {
        const result = await db.select().from(project)
        res.status(200).json({ message: 'success', result })
    } catch (error) {
        console.log('error');
    }
}

export const projectUpdate = async (req: Request<{ cid: number }, {}, PROJECT_UPDATE>, res: Response<COMMON_RESPONSE>) => {
    try {
        const cid = Number(req.params.cid);

        const { text, link01, link02 } = req.body

        await db.update(project).set({ text, link01, link02 }).where(eq(project.id, cid))


        res.status(200).json({ message: "phoneUpdate success" })
    } catch (error) {
        console.log('db connecr');
        res.status(400).json({ message: "error" })
    }
}

export const projectDelete = async (req: Request<{ cid: number }, {}, PROJECT_DELETE>, res: Response<COMMON_RESPONSE>) => {
    try {
        const cid = Number(req.params.cid);

        await db.delete(project).where(eq(project.id, cid))
        res.status(200).json({ message: 'phoneDelete success' })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: 'error' })
    }
}
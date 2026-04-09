import { Request, Response } from "express";
import { infromation, Skill } from "../model";
import db from "../config/db";
import { eq } from "drizzle-orm";
import { COMMON_RESPONSE, SKILL_CREATE, SKILL_DELETE, SKILL_GET, SKILL_UPDATE } from "@repo/types";



export const skillPost = async (req: Request<{}, {}, SKILL_CREATE>, res: Response<COMMON_RESPONSE>) => {
    try {
        const { skill } = req.body

        await db.insert(Skill).values({ skill })
        res.status(200).json({ message: "success" })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: 'error' })
    }
}

export const skillGet = async (req: Request<{}, {}, void>, res: Response<SKILL_GET>) => {
    try {
        const result = await db.select().from(Skill)
        res.status(200).json({ message: 'success', result })
    } catch (error) {
        console.log('error');
    }
}

export const skillUpdate = async (req: Request<{ cid: number }, {}, SKILL_UPDATE>, res: Response<COMMON_RESPONSE>) => {
    try {
        const cid = Number(req.params.cid);

        const { skill } = req.body

        await db.update(Skill).set({ skill }).where(eq(Skill.id, cid))


        res.status(200).json({ message: "phoneUpdate success" })
    } catch (error) {
        console.log('db connecr');
        res.status(400).json({ message: "error" })
    }
}

export const SkillDelete = async (req: Request<{ cid: number }, {}, SKILL_DELETE>, res: Response<COMMON_RESPONSE>) => {
    try {
        const cid = Number(req.params.cid);

        await db.delete(Skill).where(eq(Skill.id, cid))
        res.status(200).json({ message: 'phoneDelete success' })
    } catch (error) {
        console.log(error);
        res.status(400).json({ message: 'error' })
    }
}
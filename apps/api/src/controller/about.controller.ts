import { ABOUT_CREATE_REQUEST, ABOUT_CREATE_RESPONSE, ABOUT_DELETE_REQUEST, ABOUT_DELETE_RESPONSE, ABOUT_GET_RESPONSE, ABOUT_UPDATE_REQUEST, ABOUT_UPDATE_RESPONSE } from "@repo/types";
import { Request, Response } from "express";
import db from "../config/db";
import { about } from "../model";
import { eq } from "drizzle-orm";


export const aboutCreate = async (req: Request<{}, {}, ABOUT_CREATE_REQUEST>, res: Response<ABOUT_CREATE_RESPONSE>) => {
    try {
        const { bio, education, dateofBirth, location, email, phone, language } = req.body
        await db.insert(about).values({ bio, education, dateofBirth, location, email, phone, language })
        res.status(200).json({ MESSAGE: 'success' })
    } catch (error) {
        console.log(error);
        res.status(400).json({ MESSAGE: 'fail' })
    }
}

export const aboutRead = async (req: Request<{}, {}, void>, res: Response<ABOUT_GET_RESPONSE>) => {
    try {
        const result = await db.select().from(about)
        res.status(200).json({ MESSAGE: "success", result })
    } catch (error) {
        console.log(error);

    }
}

export const aboutUpdate = async (
    req: Request<{ lid: number }, {}, ABOUT_UPDATE_REQUEST>,
    res: Response<ABOUT_UPDATE_RESPONSE>
) => {
    try {
        const lid = Number(req.params.lid);

        const {
            bio,
            education,
            dateofBirth,
            location,
            email,
            phone,
            language
        } = req.body;

        await db
            .update(about)
            .set({
                bio,
                education,
                dateofBirth,
                location,
                email,
                phone,
                language
            })
            .where(eq(about.id, lid)); // ✅ FIXED

        return res.status(200).json({ MESSAGE: 'success' });

    } catch (error) {
        console.log(error);

        return res.status(400).json({ MESSAGE: 'fail' });
    }
};

export const aboutDeleete = async (
    req: Request<{ lid: number }, {}, ABOUT_DELETE_REQUEST>,
    res: Response<ABOUT_DELETE_RESPONSE>
) => {
    try {
        const lid = Number(req.params.lid);

        await db
            .delete(about)
            .where(eq(about.id, lid)); // ✅ FIXED

        return res.status(200).json({ MESSAGE: 'success' });

    } catch (error) {
        console.log(error);

        return res.status(400).json({ MESSAGE: 'fail' });
    }
};

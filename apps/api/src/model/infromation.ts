import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const infromation = pgTable('infromation', {
    text: text().notNull(),
    yearExperience: text().notNull(),
    projectComplete: text().notNull().unique(),
    technologies: text().notNull().unique(),
    happyClient: text().notNull().unique(),
    id: serial().primaryKey(),
})


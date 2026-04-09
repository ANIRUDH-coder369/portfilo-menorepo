import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const Skill = pgTable('Skill', {
    skill: text().notNull(),
    id: serial().primaryKey(),

})


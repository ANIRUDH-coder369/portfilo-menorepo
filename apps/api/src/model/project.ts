import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const project = pgTable('project', {

    text: text().notNull(),
    link01: text().notNull(),
    link02: text().notNull(),
    id: serial().primaryKey(),

})


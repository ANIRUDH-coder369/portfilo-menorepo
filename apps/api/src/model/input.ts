import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const input = pgTable('input', {
    input01: text().notNull(),
    text01: text().notNull(),
    input02: text().notNull().unique(),
    text02: text().notNull().unique(),
    input03: text().notNull().unique(),
    text03: text().notNull().unique(),
    id: serial().primaryKey(),
})


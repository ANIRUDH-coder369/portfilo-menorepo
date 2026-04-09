import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const headline = pgTable('headline', {
    name: text().notNull(),
    head: text().notNull(),
    input01: text().notNull().unique(),
    input02: text().notNull().unique(),
    input03: text().notNull().unique(),
    id: serial().primaryKey(),
})


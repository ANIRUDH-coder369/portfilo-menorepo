import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const auth = pgTable('auth', {
    email: text().notNull(),
    phone: text().notNull(),
    location: text().notNull().unique(),
    link01: text().notNull().unique(),
    link02: text().notNull().unique(),
    id: serial().primaryKey(),


})


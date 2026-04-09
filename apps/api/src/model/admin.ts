import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const admim = pgTable('admin', {
    email: text().notNull(),
    password: text().notNull(),
    name: text().notNull().unique(),
    mobile: text().notNull().unique(),
    id: serial().primaryKey(),


})


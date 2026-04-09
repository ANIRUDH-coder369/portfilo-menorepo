import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const about = pgTable('about', {
    id: serial().primaryKey(),
    bio: text().notNull(),
    education: text().notNull(),
    dateofBirth: text().notNull(),
    location: text().notNull(),
    email: text().notNull(),
    phone: text().notNull(),
    language: text().notNull()
})
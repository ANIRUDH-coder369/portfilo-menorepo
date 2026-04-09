import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const Message = pgTable('Message', {
    email: text().notNull(),
    name: text().notNull(),
    subject: text().notNull(),
    issue: text().notNull(),
    id: serial().primaryKey(),

})


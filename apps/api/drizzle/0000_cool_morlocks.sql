CREATE TABLE "admin" (
	"email" text NOT NULL,
	"password" text NOT NULL,
	"name" text NOT NULL,
	"mobile" text NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	CONSTRAINT "admin_name_unique" UNIQUE("name"),
	CONSTRAINT "admin_mobile_unique" UNIQUE("mobile")
);

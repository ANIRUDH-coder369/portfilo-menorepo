CREATE TABLE "auth" (
	"email" text NOT NULL,
	"phone" text NOT NULL,
	"location" text NOT NULL,
	"link01" text NOT NULL,
	"link02" text NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	CONSTRAINT "auth_location_unique" UNIQUE("location"),
	CONSTRAINT "auth_link01_unique" UNIQUE("link01"),
	CONSTRAINT "auth_link02_unique" UNIQUE("link02")
);

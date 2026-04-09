CREATE TABLE "headline" (
	"name" text NOT NULL,
	"headline" text NOT NULL,
	"input01" text NOT NULL,
	"input02" text NOT NULL,
	"input03" text NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	CONSTRAINT "headline_input01_unique" UNIQUE("input01"),
	CONSTRAINT "headline_input02_unique" UNIQUE("input02"),
	CONSTRAINT "headline_input03_unique" UNIQUE("input03")
);

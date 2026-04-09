CREATE TABLE "input" (
	"input01" text NOT NULL,
	"text01" text NOT NULL,
	"input02" text NOT NULL,
	"text02" text NOT NULL,
	"input03" text NOT NULL,
	"text03" text NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	CONSTRAINT "input_input02_unique" UNIQUE("input02"),
	CONSTRAINT "input_text02_unique" UNIQUE("text02"),
	CONSTRAINT "input_input03_unique" UNIQUE("input03"),
	CONSTRAINT "input_text03_unique" UNIQUE("text03")
);

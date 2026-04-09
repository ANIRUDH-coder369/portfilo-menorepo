CREATE TABLE "infromation" (
	"text" text NOT NULL,
	"yearExperience" text NOT NULL,
	"projectComplete" text NOT NULL,
	"technologies" text NOT NULL,
	"happyClient" text NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	CONSTRAINT "infromation_projectComplete_unique" UNIQUE("projectComplete"),
	CONSTRAINT "infromation_technologies_unique" UNIQUE("technologies"),
	CONSTRAINT "infromation_happyClient_unique" UNIQUE("happyClient")
);

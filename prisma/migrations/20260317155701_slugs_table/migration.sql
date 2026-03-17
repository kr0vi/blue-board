-- CreateTable
CREATE TABLE "Slugs" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "Slugs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Slugs_slug_key" ON "Slugs"("slug");

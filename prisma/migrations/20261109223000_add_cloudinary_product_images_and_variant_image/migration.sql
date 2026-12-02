ALTER TABLE "ProductImage"
ADD COLUMN "cloudinaryPublicId" TEXT;

ALTER TABLE "ProductVariant"
ADD COLUMN "imageId" TEXT;

CREATE UNIQUE INDEX "ProductImage_cloudinaryPublicId_key"
ON "ProductImage" ("cloudinaryPublicId");

CREATE UNIQUE INDEX "ProductImage_id_productId_key"
ON "ProductImage" ("id", "productId");

CREATE INDEX "ProductVariant_imageId_idx"
ON "ProductVariant" ("imageId");

ALTER TABLE "ProductVariant"
ADD CONSTRAINT "ProductVariant_imageId_productId_fkey"
FOREIGN KEY ("imageId", "productId")
REFERENCES "ProductImage" ("id", "productId")
ON DELETE RESTRICT
ON UPDATE CASCADE;
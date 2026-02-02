$env:DATABASE_URL="postgresql://postgres:postgres@localhost:5432/arhiva?schema=public"
npx prisma generate

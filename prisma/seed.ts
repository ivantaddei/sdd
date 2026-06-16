import "dotenv/config";
import pg from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../prisma/generated/client";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const users = [
  { name: "Ana García", age: 28, country: "Argentina" },
  { name: "Carlos López", age: 35, country: "México" },
  { name: "Elena Martínez", age: 22, country: "España" },
  { name: "Pedro Silva", age: 31, country: "Chile" },
];

async function main() {
  for (const user of users) {
    await prisma.user.create({ data: user });
  }
  const count = await prisma.user.count();
  console.log(`✅ Created ${users.length} users — total: ${count}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

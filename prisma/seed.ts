import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.product.createMany({
    data: [
      { name: "Laptop", price: 80000, image: "https://via.placeholder.com/150" },
      { name: "Headphones", price: 2000, image: "https://via.placeholder.com/150" },
      { name: "Keyboard", price: 1500, image: "https://via.placeholder.com/150" },
    ],
  });
}

main().finally(() => prisma.$disconnect());

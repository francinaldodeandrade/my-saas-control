const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const plans = await prisma.plan.findMany();

  console.log("Plans encontrados:");
  console.log(plans);

const users = await prisma.user.findMany();
console.log("User encontrados:");
console.log(users);
}

main()
  .catch((error) => {
    console.error(error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

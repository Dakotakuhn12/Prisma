const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  //Fetch all records from a table:
  const genres = await prisma.genre();
  console.log(genres);
}

main();

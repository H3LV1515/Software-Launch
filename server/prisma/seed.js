import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import bcrypt from "bcrypt";

const prisma = new PrismaClient({
    adapter: new PrismaMariaDb(process.env.DATABASE_URL),
});

async function main() {
    console.log("Inicializando seed...");

    const adminExists = await prisma.user.findUnique({
        where: {
            email: "admin@softwarelaunch.com",
        },
    });

    if (adminExists) {
        console.log("Administrador ja existe. Nenhuma acao necessaria.");
        return;
    }

    const password = await bcrypt.hash("admin123", 10);

    await prisma.user.create({
        data: {
            name: "Administrador",
            email: "admin@softwarelaunch.com",
            password,
            role: "ADMIN",
            lastLogin: new Date(),
        },
    });

    console.log("Administrador criado com sucesso!");
}

main()
    .then(async () => {
        console.log("Seed finalizado com sucesso!");
        await prisma.$disconnect();
    })
    .catch(async (error) => {
        console.error("Erro ao executar o seed:", error);
        await prisma.$disconnect();
        process.exit(1);
    });

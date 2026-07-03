import prisma from "../../database/prisma.js";

class SoftwareRepository {
    async findAll() {
        return await prisma.software.findMany();
    }
}

export default new SoftwareRepository();
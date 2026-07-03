import prisma from "../../database/prisma.js"

class AuthRepository {
    async findByEmail(email) {
        return prisma.user.findUnique ({
            where: {
                email,
            },
        });
    }

    async  updateLastLogin(id) {
        return prisma.user.update({
            where: { id },
            data: { lastLogin: new Date() },
        });
    }
}

export default new AuthRepository();
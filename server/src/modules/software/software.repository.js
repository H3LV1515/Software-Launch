import prisma from "../../database/prisma.js";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 12;
const VALID_SORT_FIELDS = [
    "createdAt",
    "updatedAt",
    "title",
    "views",
    "downloads",
];

class SoftwareRepository {
    buildFilters({ search, category, status, featured }) {
    const where = {};

    if (search) {
        where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { shortDescription: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { slug: { contains: search, mode: "insensitive" } },
        ];
    }

    if (category) {
        where.category = { slug: category };
    }

    if (status) {
        where.status = status;
    }

    if (featured !== undefined) {
        where.featured = featured === true || featured === "true";
    }

    return where;
    }

    async findAll({ page = DEFAULT_PAGE, limit = DEFAULT_LIMIT, search, category, status, featured, sortBy, order } = {}) {
    const currentPage = Number(page) > 0 ? Number(page) : DEFAULT_PAGE;
    const currentLimit = Number(limit) > 0 ? Number(limit) : DEFAULT_LIMIT;
    const skip = (currentPage - 1) * currentLimit;
    const take = currentLimit;

    const where = this.buildFilters({ search, category, status, featured });
    const orderBy = {};

    if (VALID_SORT_FIELDS.includes(sortBy)) {
        orderBy[sortBy] = order === "asc" ? "asc" : "desc";
    } else {
        orderBy.createdAt = "desc";
    }

    const [data, total] = await Promise.all([
        prisma.software.findMany({
            where,
            skip,
            take,
            orderBy,
            include: {
                category: true,
                author: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        }),
        prisma.software.count({ where }),
    ]);

    return {
        data,
        meta: {
        page: currentPage,
        limit: currentLimit,
        total,
        totalPages: Math.ceil(total / currentLimit),
        },
    };
    }

    async findById(id) {
    return await prisma.software.findUnique({
        where: { id },
        include: {
        category: true,
        author: {
            select: {
            id: true,
            name: true,
            email: true,
            },
        },
        },
    });
    }

    async findBySlug(slug) {
        return await prisma.software.findUnique({
            where: { slug },
            include: {
                category: true,
                author: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        });
    }

    async create(data) {
        return await prisma.software.create({
            data,
        });
    }

    async update(id, data) {
        return await prisma.software.update({
            where: { id },
            data,
        });
    }

    async delete(id) {
        await prisma.software.delete({
            where: { id },
        });
    }
}

export default new SoftwareRepository();

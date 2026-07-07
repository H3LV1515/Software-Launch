import SoftwareService from "../software/software.service.js";

class SoftwareController {
    async index(req, res, next) {
        try {
            const { page, limit, search, category, status, featured, sortBy, order } = req.query;
            const result = await SoftwareService.findAll({
            page,
            limit,
            search,
            category,
            status,
            featured,
            sortBy,
            order,
            });

            return res.status(200).json({
            success: true,
            data: result.data,
            meta: result.meta,
            });
        } catch (error) {
            return next(error);
        }
    }

    async showById(req, res, next) {
        try {
            const { id } = req.params;
            const software = await SoftwareService.findById(Number(id));

            return res.status(200).json({
            success: true,
            data: software,
            });
        } catch (error) {
            return next(error);
        }
    }

    async showBySlug(req, res, next) {
        try {
            const { slug } = req.params;
            const software = await SoftwareService.findBySlug(slug);

            return res.status(200).json({
            success: true,
            data: software,
            });
        } catch (error) {
            return next(error);
        }
    }

        async create(req, res, next) {
        try {
            const payload = req.body;
            const authorId = req.user?.id;
            const software = await SoftwareService.create(payload, authorId);

            return res.status(201).json({
            success: true,
            data: software,
            });
        } catch (error) {
            return next(error);
        }
    }

    async update(req, res, next) {
        try {
            const { id } = req.params;
            const payload = req.body;
            const software = await SoftwareService.update(Number(id), payload);

            return res.status(200).json({
            success: true,
            data: software,
            });
        } catch (error) {
            return next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const { id } = req.params;
            await SoftwareService.delete(Number(id));

            return res.status(200).json({
            success: true,
            message: "Software excluído com sucesso.",
            });
        } catch (error) {
            return next(error);
        }
    }
}

export default new SoftwareController();

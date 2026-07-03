import SoftwareService from "../software/software.service.js";

class SoftwareController {
    async index(req, res) {
        const softwares = await SoftwareService.findAll();

        return res.status(200).json({
            success: true,
            data: softwares,
        });
    }
}

export default new SoftwareController();
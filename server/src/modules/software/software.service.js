import SoftwareRepository from "../software/software.repository.js";

class SoftwareService {
    async findAll() {
        return await SoftwareRepository.findAll();
    }
}

export default new SoftwareService();
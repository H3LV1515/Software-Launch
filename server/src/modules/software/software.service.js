import SoftwareRepository from "../software/software.repository.js";
import AppError from "../../errors/AppError.js";

class SoftwareService {
  async findAll(filters) {
    return await SoftwareRepository.findAll(filters);
  }

  async findById(id) {
    const software = await SoftwareRepository.findById(id);
    if (!software) {
      throw new AppError(404, "Software não encontrado.");
    }
    return software;
  }

  async findBySlug(slug) {
    const software = await SoftwareRepository.findBySlug(slug);
    if (!software) {
      throw new AppError(404, "Software não encontrado.");
    }
    return software;
  }

  async create(data, authorId) {
    if (!authorId) {
      throw new AppError(401, "Autor do software não identificado.");
    }

    return await SoftwareRepository.create({
      ...data,
      UserId: authorId,
    });
  }

  async update(id, data) {
    const software = await SoftwareRepository.findById(id);
    if (!software) {
      throw new AppError(404, "Software não encontrado.");
    }

    return await SoftwareRepository.update(id, data);
  }

  async delete(id) {
    const software = await SoftwareRepository.findById(id);
    if (!software) {
      throw new AppError(404, "Software não encontrado.");
    }

    await SoftwareRepository.delete(id);
  }
}

export default new SoftwareService();

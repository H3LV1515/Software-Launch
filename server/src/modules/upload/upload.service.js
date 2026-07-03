import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import AppError from "../../errors/AppError.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const uploadRoot = path.join(__dirname, "../../../uploads");
const ALLOWED_TYPES = ["logo", "banner", "screenshots"];

export function getUploadsRoot() {
  return uploadRoot;
}

export async function deleteUploadFile(type, relativePath) {
  if (!ALLOWED_TYPES.includes(type)) {
    throw new AppError(400, "Tipo de upload inválido.");
  }

  if (!relativePath || typeof relativePath !== "string") {
    throw new AppError(400, "Caminho do arquivo não informado.");
  }

  const targetRoot = path.resolve(uploadRoot, type);
  const filePath = path.resolve(targetRoot, relativePath);

  if (!filePath.startsWith(targetRoot)) {
    throw new AppError(400, "Caminho de arquivo inválido.");
  }

  try {
    await fs.unlink(filePath);
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new AppError(404, "Arquivo não encontrado.");
    }
    throw error;
  }
}

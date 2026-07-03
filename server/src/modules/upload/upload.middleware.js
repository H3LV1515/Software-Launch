import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";
import crypto from "crypto";
import AppError from "../../errors/AppError.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadRoot = path.join(__dirname, "../../../uploads");

const MIME_TYPES = {
  logo: ["image/jpeg", "image/png", "image/webp"],
  banner: ["image/jpeg", "image/png", "image/webp"],
  screenshots: ["image/jpeg", "image/png", "image/webp"],
};

function getDestination(fieldname) {
  const now = new Date();
  const year = String(now.getFullYear());
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return path.join(uploadRoot, fieldname, year, month, day);
}

const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const destination = getDestination(file.fieldname);
    try {
      await fs.mkdir(destination, { recursive: true });
      cb(null, destination);
    } catch (error) {
      cb(error);
    }
  },
  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const uniqueName = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${extension}`;
    cb(null, uniqueName);
  },
});

function fileFilter(req, file, cb) {
  const allowedMimeTypes = MIME_TYPES[file.fieldname];

  if (!allowedMimeTypes) {
    return cb(new AppError(400, "Campo de upload inválido."));
  }

  if (!allowedMimeTypes.includes(file.mimetype)) {
    return cb(new AppError(400, "Tipo de arquivo não suportado. Use JPEG, PNG ou WEBP."));
  }

  return cb(null, true);
}

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
});

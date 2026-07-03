import { deleteUploadFile } from "./upload.service.js";

function formatUpload(file) {
  const relativePath = file.path.replace(/\\/g, "/").split("/uploads/").pop();

  return {
    fieldname: file.fieldname,
    originalname: file.originalname,
    filename: file.filename,
    size: file.size,
    mimeType: file.mimetype,
    relativePath,
    url: `/uploads/${relativePath}`,
  };
}

class UploadController {
  async uploadLogo(req, res, next) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Arquivo de logo não enviado.",
        });
      }

      return res.status(201).json({
        success: true,
        file: formatUpload(req.file),
      });
    } catch (error) {
      return next(error);
    }
  }

  async uploadBanner(req, res, next) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Arquivo de banner não enviado.",
        });
      }

      return res.status(201).json({
        success: true,
        file: formatUpload(req.file),
      });
    } catch (error) {
      return next(error);
    }
  }

  async uploadScreenshots(req, res, next) {
    try {
      if (!req.files || !req.files.length) {
        return res.status(400).json({
          success: false,
          message: "Nenhum screenshot enviado.",
        });
      }

      return res.status(201).json({
        success: true,
        files: req.files.map(formatUpload),
      });
    } catch (error) {
      return next(error);
    }
  }

  async deleteImage(req, res, next) {
    try {
      const { type } = req.query;
      const { path: filePath } = req.query;

      if (!type || !filePath) {
        return res.status(400).json({
          success: false,
          message: "Tipo e caminho do arquivo precisam ser informados.",
        });
      }

      await deleteUploadFile(type, filePath);

      return res.status(200).json({
        success: true,
        message: "Arquivo excluído com sucesso.",
      });
    } catch (error) {
      return next(error);
    }
  }
}

export default new UploadController();

import { ZodError } from "zod";
import AppError from "../errors/AppError.js";

export function errorHandler(err, req, res, next) {
  console.error('errorHandler caught:', err);

  if (
    err instanceof SyntaxError &&
    err.status === 400 &&
    (err.type === "entity.parse.failed" || err.body)
  ) {
    return res.status(400).json({
      success: false,
      message: "JSON inválido.",
    });
  }

  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: "Erro de validação.",
      errors: err.errors,
    });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      details: err.details,
    });
  }

  console.error(err.stack || err);
  return res.status(500).json({
    success: false,
    message: "Erro interno do servidor.",
  });
}

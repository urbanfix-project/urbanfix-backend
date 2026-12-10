import ResponseHelper from '../utils/responseHelper.js';

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  // Error de sintaxis en el JSON recibido
  if (err.type === 'entity.parse.failed') {
    return ResponseHelper.badRequest(
      res,
      'El formato JSON es inválido'
    );
  }

  // Errores inesperados del servidor
  console.error('[Error global]:', err.message);

  return ResponseHelper.error(res);
};
import { Router } from 'express';

import {
  createServiceRequest,
  getMyServiceRequests,
  getAvailableServiceRequests,
  acceptServiceRequest,
  rejectServiceRequest,
  getAssignedServiceRequests,
  startServiceRequest,
  completeServiceRequest
} from './serviceRequest.controller.js';

import {
  authenticate,
  authorize
} from '../../middlewares/auth.middleware.js';

import { validateSchema } from '../../middlewares/validateData.js';

import {
  createServiceRequestSchema
} from './serviceRequest.schema.js';

const router = Router();

// Crear solicitud - CLIENTE
router.post('/', authenticate, authorize('CLIENTE'), validateSchema(createServiceRequestSchema), createServiceRequest);

// Mis solicitudes - CLIENTE
router.get('/mine', authenticate, authorize('CLIENTE'), getMyServiceRequests);

// Solicitudes disponibles - TECNICO
router.get('/available', authenticate, authorize('TECNICO'), getAvailableServiceRequests);

// Aceptar solicitud - TECNICO
router.patch('/:id/accept', authenticate, authorize('TECNICO'), acceptServiceRequest);

// Rechazar solicitud - TECNICO
router.patch('/:id/reject', authenticate, authorize('TECNICO'), rejectServiceRequest);

// Trabajos del técnico autenticado - URBAN-74
router.get('/assigned', authenticate, authorize('TECNICO'), getAssignedServiceRequests);

// Cambios de estado siempre autorizados en el servidor
router.patch('/:id/start', authenticate, authorize('TECNICO'), startServiceRequest);
router.patch('/:id/complete', authenticate, authorize('TECNICO'), completeServiceRequest);

export default router;


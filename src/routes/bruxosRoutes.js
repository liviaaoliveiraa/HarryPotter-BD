import { Router } from 'express';
import * as bruxoControllers from '../controllers/bruxoController.js';

const router = Router();


router.get('/', bruxoControllers.listarTodos);
router.get('/:id', BruxoController.buscarPorId);
router.post('/', BruxoController.criar);
router.put('/:id', BruxoController.atualizar);
router.delete('/:id', BruxoController.deletar);

export default router;

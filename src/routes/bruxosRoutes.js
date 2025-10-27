import { Router } from 'express';
import * as bruxoControllers from './../controllers/bruxoControllers.js';

const router = Router();


router.get('/', bruxoControllers.listarTodos);
router.get('/:id', bruxoControllers.listarUm);
router.post('/', bruxoControllers.criar);
router.delete('/:id',bruxoControllers.deletar);
router.put('/:id', bruxoControllers.atualizar)

export default router;

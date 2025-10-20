import { Router } from 'express';
import * as bruxoControllers from './../controllers/bruxoControllers.js';

const router = Router();


router.get('/', bruxoControllers.listarTodos);
router.get('/:id', bruxoControllers.listarUm);

export default router;

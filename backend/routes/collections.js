// routes/collections.js
import express from 'express';
import { getCollections, getCollection } from '../controllers/collectionController.js';

const router = express.Router();

router.get('/', getCollections);
router.get('/:id', getCollection);

export default router;
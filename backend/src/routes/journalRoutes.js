import express from 'express';
import {
  createJournal,
  getAllJournal,
  getSingleJournal,
  updateJournal,
  deleteJournal,
} from '../controllers/journalController.js';

const router = express.Router();

router.post('/', createJournal);
router.get('/', getAllJournal);
router.get('/:id', getSingleJournal);
router.put('/:id', updateJournal);
router.delete('/:id', deleteJournal);

export default router;

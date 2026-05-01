const express = require('express');
const router = express.Router();
const leadController = require('../controllers/leadController');
const { validateLead, validateNote, validateObjectId } = require('../middleware/validation');

router.route('/')
  .post(validateLead, leadController.createLead.bind(leadController))
  .get(leadController.getLeads.bind(leadController));

router.route('/:id')
  .get(validateObjectId, leadController.getLeadById.bind(leadController))
  .put(validateObjectId, leadController.updateLead.bind(leadController))
  .delete(validateObjectId, leadController.deleteLead.bind(leadController));

router.post('/:id/notes', validateObjectId, validateNote, leadController.addNote.bind(leadController));

module.exports = router;

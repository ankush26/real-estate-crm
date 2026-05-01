const leadService = require('../services/leadService');
const logger = require('../utils/logger');

class LeadController {
  async createLead(req, res, next) {
    try {
      const lead = await leadService.createLead(req.body);
      logger.info(`Lead created: ${lead._id} — ${lead.name}`);
      res.status(201).json({ success: true, data: lead });
    } catch (error) {
      next(error);
    }
  }

  async getLeads(req, res, next) {
    try {
      const result = await leadService.getLeads(req.query);
      res.json({ success: true, ...result });
    } catch (error) {
      next(error);
    }
  }

  async getLeadById(req, res, next) {
    try {
      const lead = await leadService.getLeadById(req.params.id);
      res.json({ success: true, data: lead });
    } catch (error) {
      next(error);
    }
  }

  async updateLead(req, res, next) {
    try {
      const lead = await leadService.updateLead(req.params.id, req.body);
      logger.info(`Lead updated: ${lead._id}`);
      res.json({ success: true, data: lead });
    } catch (error) {
      next(error);
    }
  }

  async deleteLead(req, res, next) {
    try {
      await leadService.deleteLead(req.params.id);
      logger.info(`Lead deleted: ${req.params.id}`);
      res.json({ success: true, message: 'Lead deleted successfully' });
    } catch (error) {
      next(error);
    }
  }

  async addNote(req, res, next) {
    try {
      const lead = await leadService.addNote(req.params.id, req.body);
      res.json({ success: true, data: lead });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new LeadController();

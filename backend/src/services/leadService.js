const leadRepository = require('../repositories/leadRepository');
const AppError = require('../utils/AppError');

const VALID_SORT_FIELDS = ['createdAt', 'budget', 'name', 'status'];

class LeadService {
  async createLead(dto) {
    return leadRepository.create(dto);
  }

  async getLeads({ search, source, status, sortBy, sortOrder, page, limit } = {}) {
    const filter = {};

    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { name: { $regex: escaped, $options: 'i' } },
        { phone: { $regex: escaped, $options: 'i' } },
        { email: { $regex: escaped, $options: 'i' } },
      ];
    }

    if (source && source !== 'all') filter.source = source;
    if (status && status !== 'all') filter.status = status;

    const sortField = VALID_SORT_FIELDS.includes(sortBy) ? sortBy : 'createdAt';
    const sort = { [sortField]: sortOrder === 'asc' ? 1 : -1 };

    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 10));
    const skip = (pageNum - 1) * limitNum;

    const [leads, total] = await Promise.all([
      leadRepository.findAll({ filter, sort, skip, limit: limitNum }),
      leadRepository.count(filter),
    ]);

    return {
      leads,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum),
      },
    };
  }

  async getLeadById(id) {
    const lead = await leadRepository.findById(id);
    if (!lead) throw new AppError('Lead not found', 404);
    return lead;
  }

  async updateLead(id, dto) {
    // Prevent overwriting notes via bulk update
    delete dto.notes;
    const lead = await leadRepository.update(id, dto);
    if (!lead) throw new AppError('Lead not found', 404);
    return lead;
  }

  async deleteLead(id) {
    const lead = await leadRepository.delete(id);
    if (!lead) throw new AppError('Lead not found', 404);
    return lead;
  }

  async addNote(id, { content, createdBy }) {
    const lead = await leadRepository.addNote(id, { content, createdBy });
    if (!lead) throw new AppError('Lead not found', 404);
    return lead;
  }
}

module.exports = new LeadService();

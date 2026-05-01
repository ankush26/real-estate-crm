const Lead = require('../models/Lead');

class LeadRepository {
  async create(leadData) {
    const lead = new Lead(leadData);
    return lead.save();
  }

  async findAll({ filter = {}, sort = { createdAt: -1 }, skip = 0, limit = 10 }) {
    return Lead.find(filter).sort(sort).skip(skip).limit(limit).lean();
  }

  async count(filter = {}) {
    return Lead.countDocuments(filter);
  }

  async findById(id) {
    return Lead.findById(id);
  }

  async update(id, updateData) {
    return Lead.findByIdAndUpdate(id, { $set: updateData }, {
      new: true,
      runValidators: true,
    });
  }

  async delete(id) {
    return Lead.findByIdAndDelete(id);
  }

  async addNote(id, note) {
    return Lead.findByIdAndUpdate(
      id,
      { $push: { notes: { $each: [note], $position: 0 } } },
      { new: true }
    );
  }

  async getStatusDistribution() {
    return Lead.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
  }

  async getSourceDistribution() {
    return Lead.aggregate([
      { $group: { _id: '$source', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
  }

  async getLeadsOverTime() {
    return Lead.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 },
    ]);
  }
}

module.exports = new LeadRepository();

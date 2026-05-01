const leadRepository = require('../repositories/leadRepository');

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

class DashboardService {
  async getStats() {
    const [total, statusDist, sourceDist, leadsOverTime] = await Promise.all([
      leadRepository.count(),
      leadRepository.getStatusDistribution(),
      leadRepository.getSourceDistribution(),
      leadRepository.getLeadsOverTime(),
    ]);

    const closedCount = statusDist.find(s => s._id === 'Closed')?.count || 0;
    const conversionRate = total > 0
      ? parseFloat(((closedCount / total) * 100).toFixed(1))
      : 0;

    const newCount = statusDist.find(s => s._id === 'New')?.count || 0;
    const contactedCount = statusDist.find(s => s._id === 'Contacted')?.count || 0;
    const siteVisitCount = statusDist.find(s => s._id === 'Site Visit')?.count || 0;

    return {
      total,
      newCount,
      contactedCount,
      siteVisitCount,
      closedCount,
      conversionRate,
      statusDistribution: statusDist.map(s => ({ name: s._id, value: s.count })),
      sourceDistribution: sourceDist.map(s => ({ name: s._id, value: s.count })),
      leadsOverTime: leadsOverTime.map(l => ({
        month: `${MONTH_NAMES[l._id.month - 1]} ${l._id.year}`,
        count: l.count,
      })),
    };
  }
}

module.exports = new DashboardService();

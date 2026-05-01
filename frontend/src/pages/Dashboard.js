import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { dashboardAPI } from '../services/api';

const STATUS_COLORS = {
  New: '#3182ce',
  Contacted: '#dd6b20',
  'Site Visit': '#805ad5',
  Closed: '#38a169',
};
const SOURCE_COLORS = ['#3182ce', '#dd6b20', '#805ad5', '#38a169', '#d69e2e', '#e53e3e'];

const STAT_CARDS = [
  { key: 'total', label: 'Total Leads', icon: '👥', colorClass: 'blue' },
  { key: 'newCount', label: 'New Leads', icon: '🆕', colorClass: 'blue' },
  { key: 'contactedCount', label: 'Contacted', icon: '📞', colorClass: 'orange' },
  { key: 'closedCount', label: 'Closed', icon: '✅', colorClass: 'green' },
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    dashboardAPI.getStats()
      .then(({ data }) => setStats(data.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="loading-container">
      <div className="spinner" />
      <p>Loading dashboard…</p>
    </div>
  );

  if (error) return (
    <div className="alert alert-error">⚠ {error}</div>
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="breadcrumb">Home</div>
          <h2>Dashboard</h2>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/leads/new')}>
          + Add New Lead
        </button>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        {STAT_CARDS.map(({ key, label, icon, colorClass }) => (
          <div key={key} className="stat-card">
            <div className={`stat-icon ${colorClass}`}>{icon}</div>
            <div className="stat-info">
              <div className="stat-value">{stats?.[key] ?? 0}</div>
              <div className="stat-label">{label}</div>
            </div>
          </div>
        ))}
        <div className="stat-card">
          <div className="stat-icon purple">📈</div>
          <div className="stat-info">
            <div className="stat-value">{stats?.conversionRate ?? 0}%</div>
            <div className="stat-label">Conversion Rate</div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        {/* Status Distribution */}
        <div className="card">
          <div className="card-header"><h3>Lead Status Distribution</h3></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={stats?.statusDistribution || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#edf2f7" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {(stats?.statusDistribution || []).map((entry) => (
                    <Cell key={entry.name} fill={STATUS_COLORS[entry.name] || '#718096'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Source Distribution */}
        <div className="card">
          <div className="card-header"><h3>Leads by Source</h3></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={stats?.sourceDistribution || []}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="44%"
                  outerRadius={78}
                  innerRadius={45}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  labelLine={false}
                >
                  {(stats?.sourceDistribution || []).map((entry, index) => (
                    <Cell key={entry.name} fill={SOURCE_COLORS[index % SOURCE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v, n) => [v, n]} />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: 12, marginTop: 4 }}
                  formatter={(value) => <span style={{ color: '#4a5568' }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Leads Over Time */}
        {stats?.leadsOverTime?.length > 0 && (
          <div className="card" style={{ gridColumn: '1 / -1' }}>
            <div className="card-header"><h3>Leads Over Time</h3></div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={stats.leadsOverTime}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#edf2f7" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="count"
                    stroke="#3182ce"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

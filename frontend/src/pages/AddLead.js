import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { leadAPI } from '../services/api';

const PROPERTY_TYPES = ['1BHK', '2BHK', '3BHK', 'Plot', 'Villa', 'Commercial', 'Other'];
const SOURCES = ['Facebook', 'Google', 'Referral', 'Walk-in', 'Website', 'Other'];
const STATUSES = ['New', 'Contacted', 'Site Visit', 'Closed'];

const INITIAL = {
  name: '', phone: '', email: '', budget: '', location: '',
  propertyType: 'Other', source: 'Other', status: 'New', assignedAgent: '',
};

function validate(data) {
  const errors = {};

  if (!data.name.trim()) errors.name = 'Name is required';
  else if (data.name.trim().length < 2) errors.name = 'Name must be at least 2 characters';

  if (!data.phone.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!/^[+\d\s\-().]+$/.test(data.phone.trim())) {
    errors.phone = 'Phone may only contain digits, +, spaces, hyphens, or parentheses';
  } else {
    const digits = data.phone.replace(/\D/g, '');
    if (digits.length < 10) errors.phone = 'Phone number must have at least 10 digits';
    else if (digits.length > 15) errors.phone = 'Phone number cannot exceed 15 digits';
  }

  if (!data.email.trim()) errors.email = 'Email is required';
  else if (!/^\S+@\S+\.\S+$/.test(data.email)) errors.email = 'Valid email is required';

  if (data.budget && isNaN(Number(data.budget))) errors.budget = 'Budget must be a number';
  if (data.budget && Number(data.budget) < 0) errors.budget = 'Budget cannot be negative';

  return errors;
}

export default function AddLead() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length) { setErrors(validationErrors); return; }

    setSubmitting(true);
    setApiError('');
    try {
      const payload = { ...formData };
      if (!payload.budget) delete payload.budget;
      const { data } = await leadAPI.create(payload);
      navigate(`/leads/${data.data._id}`);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="breadcrumb">
            <span style={{ cursor: 'pointer', color: 'var(--accent)' }} onClick={() => navigate('/leads')}>Leads</span>
            {' / Add New'}
          </div>
          <h2>Add New Lead</h2>
        </div>
      </div>

      {apiError && <div className="alert alert-error">⚠ {apiError}</div>}

      <div className="card">
        <div className="card-header"><h3>Lead Information</h3></div>
        <div className="card-body">
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              {/* Name */}
              <div className="form-group">
                <label>Full Name *</label>
                <input name="name" className={`form-control${errors.name ? ' error' : ''}`}
                  placeholder="e.g. Priya Sharma" value={formData.name} onChange={handleChange} />
                {errors.name && <span className="error-msg">{errors.name}</span>}
              </div>

              {/* Phone */}
              <div className="form-group">
                <label>Phone Number *</label>
                <input name="phone" className={`form-control${errors.phone ? ' error' : ''}`}
                  placeholder="e.g. +91 98765 43210" value={formData.phone} onChange={handleChange} />
                {errors.phone && <span className="error-msg">{errors.phone}</span>}
              </div>

              {/* Email */}
              <div className="form-group">
                <label>Email Address *</label>
                <input name="email" type="email" className={`form-control${errors.email ? ' error' : ''}`}
                  placeholder="e.g. priya@example.com" value={formData.email} onChange={handleChange} />
                {errors.email && <span className="error-msg">{errors.email}</span>}
              </div>

              {/* Budget */}
              <div className="form-group">
                <label>Budget (₹)</label>
                <input name="budget" type="number" min="0" className={`form-control${errors.budget ? ' error' : ''}`}
                  placeholder="e.g. 5000000" value={formData.budget} onChange={handleChange} />
                {errors.budget && <span className="error-msg">{errors.budget}</span>}
              </div>

              {/* Location */}
              <div className="form-group">
                <label>Preferred Location</label>
                <input name="location" className="form-control"
                  placeholder="e.g. Koramangala, Bangalore" value={formData.location} onChange={handleChange} />
              </div>

              {/* Property Type */}
              <div className="form-group">
                <label>Property Type</label>
                <select name="propertyType" className="form-control" value={formData.propertyType} onChange={handleChange}>
                  {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              {/* Source */}
              <div className="form-group">
                <label>Lead Source</label>
                <select name="source" className="form-control" value={formData.source} onChange={handleChange}>
                  {SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {/* Status */}
              <div className="form-group">
                <label>Status</label>
                <select name="status" className="form-control" value={formData.status} onChange={handleChange}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {/* Assigned Agent */}
              <div className="form-group">
                <label>Assigned Agent</label>
                <input name="assignedAgent" className="form-control"
                  placeholder="e.g. Rahul Singh" value={formData.assignedAgent} onChange={handleChange} />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Saving…' : '✓ Save Lead'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate('/leads')}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

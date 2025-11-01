import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaLock, FaPhone } from 'react-icons/fa';
import ModernCard from '../components/ui/ModernCard';
import ModernButton from '../components/ui/ModernButton';
import ModernInput from '../components/ui/ModernInput';
// import Loading from '../components/ui/Loading'; // Currently unused
import { useAuth } from '../contexts/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    gender: '',
    address: {
      street: '',
      city: '',
      state: '',
      country: 'India',
      zipCode: ''
    }
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('address.')) {
      const key = name.split('.')[1];
      setForm(prev => ({ ...prev, address: { ...prev.address, [key]: value } }));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = 'First name is required';
    if (!form.lastName.trim()) errs.lastName = 'Last name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email';
    if (!form.phone.trim()) errs.phone = 'Phone is required';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 8) errs.password = 'Password must be at least 8 characters';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (!form.dateOfBirth) errs.dateOfBirth = 'Date of birth is required';
    if (!form.gender) errs.gender = 'Gender is required';
    if (!form.address.street) errs['address.street'] = 'Street is required';
    if (!form.address.city) errs['address.city'] = 'City is required';
    if (!form.address.state) errs['address.state'] = 'State is required';
    if (!form.address.zipCode) errs['address.zipCode'] = 'ZIP code is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setLoading(true);
    try {
      const { success, error, data } = await register({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phone: form.phone,
        password: form.password,
        dateOfBirth: form.dateOfBirth,
        gender: form.gender,
        address: form.address
      });
      if (success) {
        setSuccess('Registration successful! Please check your email for verification.');
        setTimeout(() => navigate('/login'), 2500);
      } else {
        // Log the error for debugging
        console.error('Registration error:', error, data);
        setErrors({ submit: error || (data && data.error) || 'Registration failed. Please check your details and try again.' });
      }
    } catch (err) {
      // Log the error for debugging
      console.error('Registration exception:', err);
      setErrors({ submit: err.message || 'Registration failed (exception). Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="register-page" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--gradient-bg)' }}>
      <ModernCard style={{ maxWidth: 480, width: '100%', padding: 32 }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 18, textAlign: 'center' }}>Create Account</h2>
        {success && <div style={{ color: 'green', fontSize: 14, marginBottom: 12 }}>{success}</div>}
        {errors.submit && <div style={{ color: 'red', fontSize: 14, marginBottom: 12 }}>{errors.submit}</div>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <ModernInput
              label="First Name"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              required
              error={errors.firstName}
            />
            <ModernInput
              label="Last Name"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              required
              error={errors.lastName}
            />
          </div>
          <ModernInput
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            error={errors.email}
          />
          <ModernInput
            label="Phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            error={errors.phone}
          />
          <div style={{ display: 'flex', gap: 10 }}>
            <ModernInput
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              error={errors.password}
            />
            <ModernInput
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              error={errors.confirmPassword}
            />
          </div>
          <ModernInput
            label="Date of Birth"
            name="dateOfBirth"
            type="date"
            value={form.dateOfBirth}
            onChange={handleChange}
            required
            error={errors.dateOfBirth}
          />
          <div style={{ display: 'flex', gap: 10 }}>
            <label style={{ fontWeight: 500, color: '#333', marginTop: 8 }}>Gender:</label>
            <select name="gender" value={form.gender} onChange={handleChange} required style={{ flex: 1, padding: '0.5rem', borderRadius: 8, border: '1px solid #e0e0e0' }}>
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {errors.gender && <span style={{ color: 'red', fontSize: 12 }}>{errors.gender}</span>}
          </div>
          <ModernInput
            label="Street Address"
            name="address.street"
            value={form.address.street}
            onChange={handleChange}
            required
            error={errors['address.street']}
          />
          <div style={{ display: 'flex', gap: 10 }}>
            <ModernInput
              label="City"
              name="address.city"
              value={form.address.city}
              onChange={handleChange}
              required
              error={errors['address.city']}
            />
            <ModernInput
              label="State"
              name="address.state"
              value={form.address.state}
              onChange={handleChange}
              required
              error={errors['address.state']}
            />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <ModernInput
              label="Country"
              name="address.country"
              value={form.address.country}
              onChange={handleChange}
              required
            />
            <ModernInput
              label="ZIP Code"
              name="address.zipCode"
              value={form.address.zipCode}
              onChange={handleChange}
              required
              error={errors['address.zipCode']}
            />
          </div>
          <ModernButton type="submit" variant="primary" loading={loading}>
            Register
          </ModernButton>
        </form>
        <div style={{ marginTop: 18, textAlign: 'center', color: 'var(--text-secondary)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>Sign in</Link>
        </div>
      </ModernCard>
    </motion.div>
  );
};

export default Register;

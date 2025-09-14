import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    userType: 'STUDENT',
    graduationYear: '',
    expectedGraduationYear: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const submitData = {
      ...formData,
      graduationYear: formData.userType === 'ALUMNUS' ? parseInt(formData.graduationYear) : null,
      expectedGraduationYear: formData.userType === 'STUDENT' ? parseInt(formData.expectedGraduationYear) : null,
    };

    const result = await register(submitData);
    
    if (result.success) {
      toast.success('Registration successful! Please login to continue.');
      navigate('/login');
    } else {
      toast.error(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="flex justify-center">
            <div className="p-4 bg-primary-600 rounded-full">
              <GraduationCap className="h-12 w-12 text-accent-400" />
            </div>
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-textPrimary">
            Join EduBond
          </h2>
          <p className="mt-2 text-center text-sm text-textPrimary">
            Create your account to connect with the community
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-textPrimary">
                  First Name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  className="input-field mt-1"
                  placeholder="First name"
                  value={formData.firstName}
                  onChange={handleChange}
                />
              </div>
              
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-textPrimary">
                  Last Name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  required
                  className="input-field mt-1"
                  placeholder="Last name"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-textPrimary">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="input-field mt-1"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-textPrimary">
                Password
              </label>
              <div className="mt-1 relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="input-field pr-10"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </button>
              </div>
            </div>
            
            <div>
              <label htmlFor="userType" className="block text-sm font-medium text-textPrimary">
                I am a
              </label>
              <select
                id="userType"
                name="userType"
                className="input-field mt-1"
                value={formData.userType}
                onChange={handleChange}
              >
                <option value="STUDENT">Current Student</option>
                <option value="ALUMNUS">Alumni</option>
              </select>
            </div>
            
            {formData.userType === 'ALUMNUS' && (
              <div>
                <label htmlFor="graduationYear" className="block text-sm font-medium text-textPrimary">
                  Graduation Year
                </label>
                <input
                  id="graduationYear"
                  name="graduationYear"
                  type="number"
                  min="1950"
                  max={new Date().getFullYear()}
                  required
                  className="input-field mt-1"
                  placeholder="e.g., 2020"
                  value={formData.graduationYear}
                  onChange={handleChange}
                />
              </div>
            )}
            
            {formData.userType === 'STUDENT' && (
              <div>
                <label htmlFor="expectedGraduationYear" className="block text-sm font-medium text-textPrimary">
                  Expected Graduation Year
                </label>
                <input
                  id="expectedGraduationYear"
                  name="expectedGraduationYear"
                  type="number"
                  min={new Date().getFullYear()}
                  max={new Date().getFullYear() + 10}
                  required
                  className="input-field mt-1"
                  placeholder="e.g., 2025"
                  value={formData.expectedGraduationYear}
                  onChange={handleChange}
                />
              </div>
            )}
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-textPrimary">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-medium text-primary-600 hover:text-primary-700"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
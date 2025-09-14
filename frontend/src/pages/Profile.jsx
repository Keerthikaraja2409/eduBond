import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { userAPI, profileAPI } from '../services/api';
import { User, Save, MapPin, Briefcase, Calendar, BookOpen } from 'lucide-react';
import Layout from '../components/Layout';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await userAPI.getProfile();
      setProfile(response.data);
      
      if (response.data.userType === 'ALUMNUS' && response.data.alumniProfile) {
        setFormData({
          graduationYear: response.data.alumniProfile.graduationYear || '',
          industry: response.data.alumniProfile.industry || '',
          location: response.data.alumniProfile.location || '',
          workHistory: response.data.alumniProfile.workHistory || '',
          skills: response.data.alumniProfile.skills || '',
          bio: response.data.alumniProfile.bio || '',
          isMentor: response.data.alumniProfile.isMentor || false,
          contactVisibility: response.data.alumniProfile.contactVisibility || 'PRIVATE',
        });
      } else if (response.data.userType === 'STUDENT' && response.data.studentProfile) {
        setFormData({
          expectedGraduationYear: response.data.studentProfile.expectedGraduationYear || '',
          academicInterests: response.data.studentProfile.academicInterests || '',
          careerGoals: response.data.studentProfile.careerGoals || '',
          skills: response.data.studentProfile.skills || '',
          bio: response.data.studentProfile.bio || '',
          isMentee: response.data.studentProfile.isMentee || false,
          contactVisibility: response.data.studentProfile.contactVisibility || 'PRIVATE',
        });
      }
    } catch (error) {
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (profile.userType === 'ALUMNUS') {
        await profileAPI.updateAlumniProfile(formData);
      } else {
        await profileAPI.updateStudentProfile(formData);
      }
      
      toast.success('Profile updated successfully!');
      fetchProfile();
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Profile Header */}
        <div className="card p-6">
          <div className="flex items-center space-x-4">
            <div className="h-20 w-20 bg-primary-600 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-medium">
                {profile?.firstName?.[0]}{profile?.lastName?.[0]}
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {profile?.firstName} {profile?.lastName}
              </h1>
              <p className="text-gray-600 capitalize">
                {profile?.userType?.toLowerCase()}
                {profile?.isVerified && (
                  <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Verified
                  </span>
                )}
              </p>
              <p className="text-sm text-gray-500">{profile?.email}</p>
            </div>
          </div>
        </div>

        {/* Profile Form */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Profile Information</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {profile?.userType === 'ALUMNUS' ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <Calendar className="inline h-4 w-4 mr-1" />
                      Graduation Year
                    </label>
                    <input
                      type="number"
                      name="graduationYear"
                      value={formData.graduationYear}
                      onChange={handleInputChange}
                      min="1950"
                      max={new Date().getFullYear()}
                      className="input-field"
                      placeholder="e.g., 2020"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <Briefcase className="inline h-4 w-4 mr-1" />
                      Industry
                    </label>
                    <input
                      type="text"
                      name="industry"
                      value={formData.industry}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="e.g., Technology, Healthcare"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <MapPin className="inline h-4 w-4 mr-1" />
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="e.g., New York, NY"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Work History (JSON format)
                  </label>
                  <textarea
                    name="workHistory"
                    value={formData.workHistory}
                    onChange={handleInputChange}
                    rows={4}
                    className="input-field"
                    placeholder='e.g., [{"company": "Tech Corp", "position": "Software Engineer", "startYear": 2020, "endYear": 2023}]'
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="isMentor"
                    checked={formData.isMentor}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-900">
                    Available for mentorship
                  </label>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    Expected Graduation Year
                  </label>
                  <input
                    type="number"
                    name="expectedGraduationYear"
                    value={formData.expectedGraduationYear}
                    onChange={handleInputChange}
                    min={new Date().getFullYear()}
                    max={new Date().getFullYear() + 10}
                    className="input-field"
                    placeholder="e.g., 2025"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <BookOpen className="inline h-4 w-4 mr-1" />
                    Academic Interests (JSON format)
                  </label>
                  <textarea
                    name="academicInterests"
                    value={formData.academicInterests}
                    onChange={handleInputChange}
                    rows={3}
                    className="input-field"
                    placeholder='e.g., ["Computer Science", "Data Science", "Machine Learning"]'
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Career Goals
                  </label>
                  <textarea
                    name="careerGoals"
                    value={formData.careerGoals}
                    onChange={handleInputChange}
                    rows={3}
                    className="input-field"
                    placeholder="Describe your career aspirations..."
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="isMentee"
                    checked={formData.isMentee}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-900">
                    Seeking mentorship
                  </label>
                </div>
              </>
            )}

            {/* Common Fields */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Skills (JSON format)
              </label>
              <textarea
                name="skills"
                value={formData.skills}
                onChange={handleInputChange}
                rows={3}
                className="input-field"
                placeholder='e.g., ["JavaScript", "React", "Node.js", "Python"]'
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bio
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                rows={4}
                className="input-field"
                placeholder="Tell us about yourself..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contact Visibility
              </label>
              <select
                name="contactVisibility"
                value={formData.contactVisibility}
                onChange={handleInputChange}
                className="input-field"
              >
                <option value="PRIVATE">Private</option>
                <option value="CONNECTED_ONLY">Connected Members Only</option>
                <option value="PUBLIC">Public</option>
              </select>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="btn-primary flex items-center space-x-2"
              >
                <Save className="h-4 w-4" />
                <span>{saving ? 'Saving...' : 'Save Profile'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
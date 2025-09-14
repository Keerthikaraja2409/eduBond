import React, { useState, useEffect } from 'react';
import { userAPI, connectionAPI } from '../services/api';
import { Search as SearchIcon, UserCheck, MapPin, Briefcase, Calendar } from 'lucide-react';
import Layout from '../components/Layout';
import toast from 'react-hot-toast';

const Search = () => {
  const [searchParams, setSearchParams] = useState({
    userType: '',
    name: '',
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    page: 0,
    size: 10,
    totalPages: 0,
    totalElements: 0,
  });

  useEffect(() => {
    searchUsers();
  }, [pagination.page]);

  const searchUsers = async (resetPage = false) => {
    setLoading(true);
    try {
      const params = {
        ...searchParams,
        page: resetPage ? 0 : pagination.page,
        size: pagination.size,
      };

      // Remove empty parameters
      Object.keys(params).forEach(key => {
        if (params[key] === '') {
          delete params[key];
        }
      });

      const response = await userAPI.searchUsers(params);
      setUsers(response.data.content);
      setPagination({
        ...pagination,
        page: response.data.number,
        totalPages: response.data.totalPages,
        totalElements: response.data.totalElements,
      });
    } catch (error) {
      toast.error('Failed to search users');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPagination({ ...pagination, page: 0 });
    searchUsers(true);
  };

  const handleInputChange = (e) => {
    setSearchParams({
      ...searchParams,
      [e.target.name]: e.target.value,
    });
  };

  const sendConnectionRequest = async (userId) => {
    try {
      await connectionAPI.sendRequest(userId);
      toast.success('Connection request sent!');
    } catch (error) {
      toast.error(error.response?.data || 'Failed to send connection request');
    }
  };

  const nextPage = () => {
    if (pagination.page < pagination.totalPages - 1) {
      setPagination({ ...pagination, page: pagination.page + 1 });
    }
  };

  const prevPage = () => {
    if (pagination.page > 0) {
      setPagination({ ...pagination, page: pagination.page - 1 });
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="card p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Search Members</h1>
          
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Member Type
                </label>
                <select
                  name="userType"
                  value={searchParams.userType}
                  onChange={handleInputChange}
                  className="input-field"
                >
                  <option value="">All Members</option>
                  <option value="STUDENT">Students</option>
                  <option value="ALUMNUS">Alumni</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={searchParams.name}
                  onChange={handleInputChange}
                  placeholder="Search by name..."
                  className="input-field"
                />
              </div>
              
              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <SearchIcon className="h-4 w-4" />
                  <span>{loading ? 'Searching...' : 'Search'}</span>
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Results */}
        <div className="card p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Search Results ({pagination.totalElements} members found)
            </h2>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-12">
              <SearchIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No members found. Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {users.map((user) => (
                <div key={user.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="h-12 w-12 bg-primary-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium">
                          {user.firstName[0]}{user.lastName[0]}
                        </span>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {user.firstName} {user.lastName}
                          </h3>
                          {user.isVerified && (
                            <UserCheck className="h-5 w-5 text-green-500" title="Verified" />
                          )}
                        </div>
                        
                        <p className="text-sm text-gray-600 capitalize mb-2">
                          {user.userType.toLowerCase()}
                        </p>

                        {/* Profile Information */}
                        <div className="space-y-1">
                          {user.alumniProfile && (
                            <>
                              {user.alumniProfile.graduationYear && (
                                <div className="flex items-center text-sm text-gray-600">
                                  <Calendar className="h-4 w-4 mr-1" />
                                  <span>Graduated {user.alumniProfile.graduationYear}</span>
                                </div>
                              )}
                              {user.alumniProfile.industry && (
                                <div className="flex items-center text-sm text-gray-600">
                                  <Briefcase className="h-4 w-4 mr-1" />
                                  <span>{user.alumniProfile.industry}</span>
                                </div>
                              )}
                              {user.alumniProfile.location && (
                                <div className="flex items-center text-sm text-gray-600">
                                  <MapPin className="h-4 w-4 mr-1" />
                                  <span>{user.alumniProfile.location}</span>
                                </div>
                              )}
                              {user.alumniProfile.bio && (
                                <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                                  {user.alumniProfile.bio}
                                </p>
                              )}
                            </>
                          )}
                          
                          {user.studentProfile && (
                            <>
                              {user.studentProfile.expectedGraduationYear && (
                                <div className="flex items-center text-sm text-gray-600">
                                  <Calendar className="h-4 w-4 mr-1" />
                                  <span>Expected graduation {user.studentProfile.expectedGraduationYear}</span>
                                </div>
                              )}
                              {user.studentProfile.careerGoals && (
                                <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                                  <strong>Career Goals:</strong> {user.studentProfile.careerGoals}
                                </p>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => sendConnectionRequest(user.id)}
                      className="btn-primary"
                    >
                      Connect
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
              <div className="text-sm text-gray-700">
                Showing {pagination.page * pagination.size + 1} to{' '}
                {Math.min((pagination.page + 1) * pagination.size, pagination.totalElements)} of{' '}
                {pagination.totalElements} results
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={prevPage}
                  disabled={pagination.page === 0}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  onClick={nextPage}
                  disabled={pagination.page >= pagination.totalPages - 1}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Search;
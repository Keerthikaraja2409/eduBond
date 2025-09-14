import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { connectionAPI, userAPI } from '../services/api';
import { Users, MessageCircle, UserCheck, Bell, TrendingUp, Zap, Star } from 'lucide-react';
import Layout from '../components/Layout';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    connections: 0,
    pendingRequests: 0,
    sentRequests: 0,
  });
  const [pendingRequests, setPendingRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [connectionsRes, pendingRes, sentRes] = await Promise.all([
        connectionAPI.getAcceptedConnections(),
        connectionAPI.getPendingRequests(),
        connectionAPI.getSentRequests(),
      ]);

      setStats({
        connections: connectionsRes.data.length,
        pendingRequests: pendingRes.data.length,
        sentRequests: sentRes.data.length,
      });

      setPendingRequests(pendingRes.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptRequest = async (connectionId) => {
    try {
      await connectionAPI.acceptRequest(connectionId);
      toast.success('Connection request accepted!');
      fetchDashboardData();
    } catch (error) {
      toast.error('Failed to accept request');
    }
  };

  const handleRejectRequest = async (connectionId) => {
    try {
      await connectionAPI.rejectRequest(connectionId);
      toast.success('Connection request rejected');
      fetchDashboardData();
    } catch (error) {
      toast.error('Failed to reject request');
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary-500 glow-effect"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="dark-gradient rounded-2xl shadow-2xl p-8 border border-secondary-500/30 glow-effect animate-slide-up">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-textPrimary text-glow mb-2">
                Welcome back, {user?.firstName}! 
                <Zap className="inline h-8 w-8 text-accent-400 ml-2 animate-bounce-subtle" />
              </h1>
              <p className="text-textSecondary text-lg">
                {user?.userType === 'STUDENT' 
                  ? 'Ready to expand your network and learn from alumni?'
                  : 'Time to share your wisdom and mentor the next generation!'
                }
              </p>
            </div>
            <div className="hidden md:block">
              <div className="p-4 bg-accent-400/20 rounded-full animate-pulse">
                <TrendingUp className="h-12 w-12 text-accent-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-interactive p-6 group animate-slide-up" style={{animationDelay: '0.1s'}}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textSecondary mb-1">Total Connections</p>
                <p className="text-3xl font-bold text-textPrimary group-hover:text-secondary-400 transition-colors duration-300">
                  {stats.connections}
                </p>
              </div>
              <div className="p-3 bg-secondary-500/20 rounded-xl group-hover:animate-bounce-subtle">
                <Users className="h-8 w-8 text-secondary-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-secondary-400 text-sm">
              <TrendingUp className="h-4 w-4 mr-1" />
              <span>Growing network</span>
            </div>
          </div>

          <div className="card-interactive p-6 group animate-slide-up" style={{animationDelay: '0.2s'}}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textSecondary mb-1">Pending Requests</p>
                <p className="text-3xl font-bold text-textPrimary group-hover:text-accent-400 transition-colors duration-300">
                  {stats.pendingRequests}
                </p>
              </div>
              <div className="p-3 bg-accent-400/20 rounded-xl group-hover:animate-bounce-subtle">
                <Bell className="h-8 w-8 text-accent-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-accent-400 text-sm">
              <Star className="h-4 w-4 mr-1" />
              <span>Awaiting response</span>
            </div>
          </div>

          <div className="card-interactive p-6 group animate-slide-up" style={{animationDelay: '0.3s'}}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textSecondary mb-1">Sent Requests</p>
                <p className="text-3xl font-bold text-textPrimary group-hover:text-primary-300 transition-colors duration-300">
                  {stats.sentRequests}
                </p>
              </div>
              <div className="p-3 bg-primary-500/20 rounded-xl group-hover:animate-bounce-subtle">
                <MessageCircle className="h-8 w-8 text-primary-300" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-primary-300 text-sm">
              <Zap className="h-4 w-4 mr-1" />
              <span>Outreach active</span>
            </div>
          </div>
        </div>

        {/* Pending Connection Requests */}
        {pendingRequests.length > 0 && (
          <div className="card p-8 animate-slide-up" style={{animationDelay: '0.4s'}}>
            <h2 className="text-2xl font-bold text-textPrimary mb-6 flex items-center">
              <Bell className="h-6 w-6 text-accent-400 mr-2" />
              Pending Connection Requests
            </h2>
            <div className="space-y-4">
              {pendingRequests.map((request, index) => (
                <div key={request.id} className="flex items-center justify-between p-6 bg-primary-800/50 rounded-xl border border-primary-600 hover:border-secondary-500 transition-all duration-300 hover:scale-[1.02] group animate-slide-up" style={{animationDelay: `${0.5 + index * 0.1}s`}}>
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 bg-accent-400 rounded-full flex items-center justify-center group-hover:animate-glow">
                      <span className="text-background text-sm font-bold">
                        {request.sender.firstName[0]}{request.sender.lastName[0]}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-textPrimary text-lg">
                        {request.sender.firstName} {request.sender.lastName}
                      </p>
                      <p className="text-textSecondary capitalize flex items-center">
                        {request.sender.userType.toLowerCase()}
                        {request.sender.isVerified && (
                          <UserCheck className="inline h-4 w-4 ml-2 text-secondary-400" />
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleAcceptRequest(request.id)}
                      className="btn-primary text-sm"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleRejectRequest(request.id)}
                      className="btn-secondary text-sm"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="card p-8 animate-slide-up" style={{animationDelay: '0.6s'}}>
          <h2 className="text-2xl font-bold text-textPrimary mb-6 flex items-center">
            <Zap className="h-6 w-6 text-accent-400 mr-2" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="/search"
              className="flex items-center p-6 border border-primary-600 rounded-xl hover:border-secondary-500 hover:bg-primary-800/30 transition-all duration-300 hover:scale-105 group"
            >
              <div className="p-3 bg-secondary-500/20 rounded-xl group-hover:animate-bounce-subtle mr-4">
                <Users className="h-8 w-8 text-secondary-400" />
              </div>
              <div>
                <p className="font-semibold text-textPrimary text-lg">Discover Members</p>
                <p className="text-textSecondary">Find and connect with amazing people</p>
              </div>
            </a>
            <a
              href="/profile"
              className="flex items-center p-6 border border-primary-600 rounded-xl hover:border-accent-400 hover:bg-primary-800/30 transition-all duration-300 hover:scale-105 group"
            >
              <div className="p-3 bg-accent-400/20 rounded-xl group-hover:animate-bounce-subtle mr-4">
                <UserCheck className="h-8 w-8 text-accent-400" />
              </div>
              <div>
                <p className="font-semibold text-textPrimary text-lg">Update Profile</p>
                <p className="text-textSecondary">Keep your information fresh and current</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
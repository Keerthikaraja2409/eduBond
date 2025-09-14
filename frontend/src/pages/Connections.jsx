import React, { useState, useEffect } from 'react';
import { connectionAPI, messageAPI } from '../services/api';
import { Users, MessageCircle, UserCheck, Clock, Send } from 'lucide-react';
import Layout from '../components/Layout';
import toast from 'react-hot-toast';

const Connections = () => {
  const [activeTab, setActiveTab] = useState('accepted');
  const [connections, setConnections] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [selectedConnection, setSelectedConnection] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchConnections();
  }, []);

  const fetchConnections = async () => {
    try {
      const [acceptedRes, pendingRes, sentRes] = await Promise.all([
        connectionAPI.getAcceptedConnections(),
        connectionAPI.getPendingRequests(),
        connectionAPI.getSentRequests(),
      ]);

      setConnections(acceptedRes.data);
      setPendingRequests(pendingRes.data);
      setSentRequests(sentRes.data);
    } catch (error) {
      toast.error('Failed to load connections');
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptRequest = async (connectionId) => {
    try {
      await connectionAPI.acceptRequest(connectionId);
      toast.success('Connection request accepted!');
      fetchConnections();
    } catch (error) {
      toast.error('Failed to accept request');
    }
  };

  const handleRejectRequest = async (connectionId) => {
    try {
      await connectionAPI.rejectRequest(connectionId);
      toast.success('Connection request rejected');
      fetchConnections();
    } catch (error) {
      toast.error('Failed to reject request');
    }
  };

  const openChat = async (connection) => {
    setSelectedConnection(connection);
    try {
      const otherUser = connection.sender.id === connection.receiver.id ? connection.receiver : connection.sender;
      const response = await messageAPI.getConversation(otherUser.id);
      setMessages(response.data);
    } catch (error) {
      toast.error('Failed to load messages');
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConnection) return;

    try {
      const otherUser = selectedConnection.sender.id !== selectedConnection.receiver.id 
        ? selectedConnection.sender 
        : selectedConnection.receiver;
      
      await messageAPI.sendMessage(otherUser.id, newMessage);
      setNewMessage('');
      
      // Refresh messages
      const response = await messageAPI.getConversation(otherUser.id);
      setMessages(response.data);
      toast.success('Message sent!');
    } catch (error) {
      toast.error('Failed to send message');
    }
  };

  const tabs = [
    { id: 'accepted', name: 'My Connections', icon: Users, count: connections.length },
    { id: 'pending', name: 'Pending Requests', icon: Clock, count: pendingRequests.length },
    { id: 'sent', name: 'Sent Requests', icon: Send, count: sentRequests.length },
  ];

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
      <div className="space-y-6">
        <div className="card p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Connections</h1>
          
          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.name}</span>
                    {tab.count > 0 && (
                      <span className="bg-gray-100 text-gray-900 py-0.5 px-2 rounded-full text-xs">
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="card p-6">
              {activeTab === 'accepted' && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-gray-900">My Connections</h2>
                  {connections.length === 0 ? (
                    <div className="text-center py-12">
                      <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">No connections yet. Start by searching for members!</p>
                    </div>
                  ) : (
                    connections.map((connection) => {
                      const otherUser = connection.sender.id !== connection.receiver.id 
                        ? connection.sender 
                        : connection.receiver;
                      
                      return (
                        <div key={connection.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 bg-primary-600 rounded-full flex items-center justify-center">
                              <span className="text-white text-sm font-medium">
                                {otherUser.firstName[0]}{otherUser.lastName[0]}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">
                                {otherUser.firstName} {otherUser.lastName}
                              </p>
                              <p className="text-sm text-gray-500 capitalize">
                                {otherUser.userType.toLowerCase()}
                                {otherUser.isVerified && (
                                  <UserCheck className="inline h-4 w-4 ml-1 text-green-500" />
                                )}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => openChat(connection)}
                            className="btn-primary flex items-center space-x-1"
                          >
                            <MessageCircle className="h-4 w-4" />
                            <span>Message</span>
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              )}

              {activeTab === 'pending' && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-gray-900">Pending Requests</h2>
                  {pendingRequests.length === 0 ? (
                    <div className="text-center py-12">
                      <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">No pending requests</p>
                    </div>
                  ) : (
                    pendingRequests.map((request) => (
                      <div key={request.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 bg-primary-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-medium">
                              {request.sender.firstName[0]}{request.sender.lastName[0]}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {request.sender.firstName} {request.sender.lastName}
                            </p>
                            <p className="text-sm text-gray-500 capitalize">
                              {request.sender.userType.toLowerCase()}
                            </p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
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
                            Reject
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'sent' && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-gray-900">Sent Requests</h2>
                  {sentRequests.length === 0 ? (
                    <div className="text-center py-12">
                      <Send className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">No sent requests</p>
                    </div>
                  ) : (
                    sentRequests.map((request) => (
                      <div key={request.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 bg-primary-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-medium">
                              {request.receiver.firstName[0]}{request.receiver.lastName[0]}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {request.receiver.firstName} {request.receiver.lastName}
                            </p>
                            <p className="text-sm text-gray-500 capitalize">
                              {request.receiver.userType.toLowerCase()}
                            </p>
                          </div>
                        </div>
                        <span className="text-sm text-yellow-600 font-medium">Pending</span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Chat Panel */}
          {selectedConnection && (
            <div className="card p-6">
              <div className="flex items-center space-x-3 mb-4 pb-4 border-b border-gray-200">
                <div className="h-10 w-10 bg-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {selectedConnection.sender.firstName[0]}{selectedConnection.sender.lastName[0]}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {selectedConnection.sender.firstName} {selectedConnection.sender.lastName}
                  </p>
                  <p className="text-sm text-gray-500">Online</p>
                </div>
              </div>

              <div className="h-64 overflow-y-auto mb-4 space-y-2">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender.id === selectedConnection.sender.id ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                        message.sender.id === selectedConnection.sender.id
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-200 text-gray-900'
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={sendMessage} className="flex space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 input-field"
                />
                <button type="submit" className="btn-primary">
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Connections;
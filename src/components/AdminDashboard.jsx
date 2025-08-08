import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, 
  Users, 
  Euro, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Shield,
  BarChart3,
  Filter,
  Search,
  MoreVertical
} from 'lucide-react';

const AdminDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('overview');
  const [bookings, setBookings] = useState([]);
  const [waiters, setWaiters] = useState([]);
  const [disputes, setDisputes] = useState([]);

  // Mock data
  const mockBookings = [
    {
      id: '1',
      clientName: 'Alex M.',
      waiterName: 'John D.',
      club: 'Berghain',
      date: '2024-01-15',
      time: '23:00',
      duration: 2,
      price: 24,
      status: 'completed',
      createdAt: '2024-01-14T10:30:00Z'
    },
    {
      id: '2',
      clientName: 'Sarah K.',
      waiterName: 'Mike R.',
      club: 'Watergate',
      date: '2024-01-16',
      time: '00:30',
      duration: 1,
      price: 12,
      status: 'active',
      createdAt: '2024-01-15T14:20:00Z'
    },
    {
      id: '3',
      clientName: 'David L.',
      waiterName: 'Anna S.',
      club: 'Tresor',
      date: '2024-01-17',
      time: '01:00',
      duration: 3,
      price: 36,
      status: 'pending',
      createdAt: '2024-01-16T09:15:00Z'
    }
  ];

  const mockWaiters = [
    {
      id: '1',
      name: 'John D.',
      email: 'john@example.com',
      status: 'verified',
      totalEarnings: 156,
      completedBookings: 12,
      rating: 4.8
    },
    {
      id: '2',
      name: 'Mike R.',
      email: 'mike@example.com',
      status: 'pending',
      totalEarnings: 89,
      completedBookings: 7,
      rating: 4.6
    },
    {
      id: '3',
      name: 'Anna S.',
      email: 'anna@example.com',
      status: 'verified',
      totalEarnings: 234,
      completedBookings: 18,
      rating: 4.9
    }
  ];

  const mockDisputes = [
    {
      id: '1',
      bookingId: '1',
      clientName: 'Alex M.',
      waiterName: 'John D.',
      reason: 'Waiter didn\'t show up',
      status: 'pending',
      createdAt: '2024-01-15T08:30:00Z'
    },
    {
      id: '2',
      bookingId: '2',
      clientName: 'Sarah K.',
      waiterName: 'Mike R.',
      reason: 'Client denied entry',
      status: 'resolved',
      createdAt: '2024-01-16T12:45:00Z'
    }
  ];

  useEffect(() => {
    setBookings(mockBookings);
    setWaiters(mockWaiters);
    setDisputes(mockDisputes);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-400';
      case 'active': return 'text-blue-400';
      case 'pending': return 'text-yellow-400';
      case 'cancelled': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'active': return <Clock className="w-4 h-4" />;
      case 'pending': return <AlertTriangle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-berlin-dark pt-20 px-4">
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <h2 className="text-2xl font-bold mb-6 text-center">Admin Sign In</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="input-field w-full"
                  placeholder="admin@waitforme.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  className="input-field w-full"
                  placeholder="Enter your password"
                />
              </div>
              
              <button 
                onClick={() => setIsLoggedIn(true)}
                className="btn-primary w-full"
              >
                Sign In
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Bookings</p>
              <p className="text-2xl font-bold">{bookings.length}</p>
            </div>
            <Clock className="w-8 h-8 text-blue-400" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Active Waiters</p>
              <p className="text-2xl font-bold">{waiters.filter(w => w.status === 'verified').length}</p>
            </div>
            <Users className="w-8 h-8 text-green-400" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Revenue</p>
              <p className="text-2xl font-bold text-accent">€{bookings.reduce((sum, b) => sum + b.price, 0)}</p>
            </div>
            <Euro className="w-8 h-8 text-accent" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Open Disputes</p>
              <p className="text-2xl font-bold text-yellow-400">{disputes.filter(d => d.status === 'pending').length}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-yellow-400" />
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Recent Bookings</h3>
          <div className="space-y-3">
            {bookings.slice(0, 5).map((booking) => (
              <div key={booking.id} className="flex items-center justify-between p-3 bg-berlin-light rounded-lg">
                <div>
                  <p className="font-medium">{booking.clientName}</p>
                  <p className="text-sm text-gray-400">{booking.club} • {booking.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">€{booking.price}</p>
                  <div className={`flex items-center text-sm ${getStatusColor(booking.status)}`}>
                    {getStatusIcon(booking.status)}
                    <span className="ml-1 capitalize">{booking.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Top Waiters</h3>
          <div className="space-y-3">
            {waiters.slice(0, 5).map((waiter) => (
              <div key={waiter.id} className="flex items-center justify-between p-3 bg-berlin-light rounded-lg">
                <div>
                  <p className="font-medium">{waiter.name}</p>
                  <p className="text-sm text-gray-400">{waiter.completedBookings} bookings</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">€{waiter.totalEarnings}</p>
                  <div className="flex items-center text-sm text-yellow-400">
                    <span className="mr-1">★</span>
                    {waiter.rating}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderBookings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">All Bookings</h3>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search bookings..."
              className="input-field pl-10"
            />
          </div>
          <button className="btn-secondary">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </button>
        </div>
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4">Booking ID</th>
                <th className="text-left py-3 px-4">Client</th>
                <th className="text-left py-3 px-4">Waiter</th>
                <th className="text-left py-3 px-4">Club</th>
                <th className="text-left py-3 px-4">Date/Time</th>
                <th className="text-left py-3 px-4">Price</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b border-gray-700">
                  <td className="py-3 px-4 font-mono text-sm">{booking.id}</td>
                  <td className="py-3 px-4">{booking.clientName}</td>
                  <td className="py-3 px-4">{booking.waiterName}</td>
                  <td className="py-3 px-4">{booking.club}</td>
                  <td className="py-3 px-4 text-sm">
                    {booking.date}<br/>
                    {booking.time}
                  </td>
                  <td className="py-3 px-4 font-semibold">€{booking.price}</td>
                  <td className="py-3 px-4">
                    <div className={`flex items-center ${getStatusColor(booking.status)}`}>
                      {getStatusIcon(booking.status)}
                      <span className="ml-1 capitalize">{booking.status}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-accent hover:text-accent-hover">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderWaiters = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Waiters Management</h3>
        <button className="btn-primary">
          Add Waiter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {waiters.map((waiter) => (
          <motion.div
            key={waiter.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-semibold">{waiter.name}</h4>
                <p className="text-sm text-gray-400">{waiter.email}</p>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs ${
                waiter.status === 'verified' 
                  ? 'bg-green-900/30 text-green-400' 
                  : 'bg-yellow-900/30 text-yellow-400'
              }`}>
                {waiter.status}
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Total Earnings</span>
                <span className="font-semibold">€{waiter.totalEarnings}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Completed</span>
                <span>{waiter.completedBookings} bookings</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Rating</span>
                <div className="flex items-center text-yellow-400">
                  <span className="mr-1">★</span>
                  {waiter.rating}
                </div>
              </div>
            </div>

            <div className="flex space-x-2 mt-4">
              <button className="btn-secondary flex-1 text-xs">
                View Details
              </button>
              <button className="btn-secondary flex-1 text-xs">
                {waiter.status === 'verified' ? 'Suspend' : 'Verify'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderDisputes = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Disputes & Reports</h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-400">
            {disputes.filter(d => d.status === 'pending').length} pending
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {disputes.map((dispute) => (
          <motion.div
            key={dispute.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold">Booking #{dispute.bookingId}</h4>
                  <div className={`px-2 py-1 rounded-full text-xs ${
                    dispute.status === 'pending' 
                      ? 'bg-yellow-900/30 text-yellow-400' 
                      : 'bg-green-900/30 text-green-400'
                  }`}>
                    {dispute.status}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-400">Client</p>
                    <p className="font-medium">{dispute.clientName}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Waiter</p>
                    <p className="font-medium">{dispute.waiterName}</p>
                  </div>
                </div>
                
                <div className="mt-3">
                  <p className="text-gray-400 text-sm">Reason</p>
                  <p className="text-sm">{dispute.reason}</p>
                </div>
                
                <p className="text-xs text-gray-400 mt-2">
                  Reported on {new Date(dispute.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex space-x-2 mt-4">
              <button className="btn-primary flex-1">
                Review
              </button>
              <button className="btn-secondary flex-1">
                Contact Parties
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-berlin-dark pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-400">Manage bookings, waiters, and disputes</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="btn-secondary">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </button>
            <button 
              onClick={() => setIsLoggedIn(false)}
              className="btn-secondary"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 mb-8 bg-berlin-gray rounded-lg p-1">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'bookings', label: 'Bookings', icon: Clock },
            { id: 'waiters', label: 'Waiters', icon: Users },
            { id: 'disputes', label: 'Disputes', icon: AlertTriangle }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentView(tab.id)}
              className={`flex items-center px-4 py-2 rounded-md transition-all ${
                currentView === tab.id
                  ? 'bg-accent text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4 mr-2" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <motion.div
          key={currentView}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {currentView === 'overview' && renderOverview()}
          {currentView === 'bookings' && renderBookings()}
          {currentView === 'waiters' && renderWaiters()}
          {currentView === 'disputes' && renderDisputes()}
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;

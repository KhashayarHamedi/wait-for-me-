import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, 
  MapPin, 
  User, 
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Calendar,
  Euro,
  Phone,
  Mail,
  Camera,
  Navigation,
  Wallet,
  Settings,
  LogOut,
  Star,
  TrendingUp
} from 'lucide-react';

const WaiterDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [activeBookings, setActiveBookings] = useState([]);
  const [earnings, setEarnings] = useState({
    total: 0,
    thisWeek: 0,
    thisMonth: 0
  });
  const [availability, setAvailability] = useState([]);
  const [currentSession, setCurrentSession] = useState(null);

  // Mock data
  const mockBookings = [
    {
      id: '1',
      clientName: 'Alex M.',
      club: 'Berghain',
      date: '2024-01-15',
      time: '23:00',
      duration: 2,
      price: 24,
      status: 'pending',
      address: 'Am Wriezener Bahnhof, 10243 Berlin'
    },
    {
      id: '2',
      clientName: 'Sarah K.',
      club: 'Watergate',
      date: '2024-01-16',
      time: '00:30',
      duration: 1,
      price: 12,
      status: 'active',
      address: 'Falckensteinstraße 49, 10997 Berlin'
    }
  ];

  const mockEarnings = {
    total: 156,
    thisWeek: 48,
    thisMonth: 156
  };

  useEffect(() => {
    setActiveBookings(mockBookings);
    setEarnings(mockEarnings);
  }, []);

  const handleAcceptBooking = (bookingId) => {
    setActiveBookings(prev => 
      prev.map(booking => 
        booking.id === bookingId 
          ? { ...booking, status: 'accepted' }
          : booking
      )
    );
  };

  const handleStartSession = (bookingId) => {
    const booking = activeBookings.find(b => b.id === bookingId);
    setCurrentSession({
      bookingId,
      startTime: new Date(),
      location: booking.address
    });
  };

  const handleCheckIn = () => {
    // Simulate location check-in
    alert('Location check-in successful!');
  };

  const handleUploadPhoto = () => {
    // Simulate photo upload
    alert('Photo uploaded successfully!');
  };

  const handleNotifyClient = () => {
    // Simulate client notification
    alert('Client notified!');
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
            <h2 className="text-2xl font-bold mb-6 text-center">Waiter Sign In</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="input-field w-full"
                  placeholder="Enter your email"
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
              
              <p className="text-center text-gray-400 text-sm">
                Want to become a waiter?{' '}
                <button className="text-accent hover:text-accent-hover">
                  Apply now
                </button>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (!isVerified) {
    return (
      <div className="min-h-screen bg-berlin-dark pt-20 px-4">
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="card text-center"
          >
            <AlertCircle className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Verification Required</h2>
            <p className="text-gray-300 mb-6">
              Please complete your ID verification to start accepting bookings.
            </p>
            
            <div className="space-y-4">
              <button className="btn-primary w-full">
                Upload ID Document
              </button>
              <button className="btn-secondary w-full">
                Take Photo
              </button>
            </div>
            
            <p className="text-sm text-gray-400 mt-4">
              This process usually takes 24-48 hours
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Earnings</p>
              <p className="text-2xl font-bold text-accent">€{earnings.total}</p>
            </div>
            <Wallet className="w-8 h-8 text-accent" />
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
              <p className="text-gray-400 text-sm">This Week</p>
              <p className="text-2xl font-bold">€{earnings.thisWeek}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-400" />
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
              <p className="text-gray-400 text-sm">Active Bookings</p>
              <p className="text-2xl font-bold">{activeBookings.filter(b => b.status === 'active').length}</p>
            </div>
            <Clock className="w-8 h-8 text-blue-400" />
          </div>
        </motion.div>
      </div>

      {/* Current Session */}
      {currentSession && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card border-2 border-accent"
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Clock className="w-5 h-5 mr-2 text-accent" />
            Active Session
          </h3>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Location</span>
              <span>{currentSession.location}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-400">Started</span>
              <span>{currentSession.startTime.toLocaleTimeString()}</span>
            </div>
            
            <div className="flex space-x-2 mt-4">
              <button onClick={handleCheckIn} className="btn-primary flex-1">
                <Navigation className="w-4 h-4 mr-2" />
                Check In
              </button>
              <button onClick={handleUploadPhoto} className="btn-secondary flex-1">
                <Camera className="w-4 h-4 mr-2" />
                Upload Photo
              </button>
            </div>
            
            <button onClick={handleNotifyClient} className="btn-primary w-full">
              Notify Client
            </button>
          </div>
        </motion.div>
      )}

      {/* Available Bookings */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Available Bookings</h3>
        <div className="space-y-4">
          {activeBookings.filter(b => b.status === 'pending').map((booking) => (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-semibold">{booking.club}</h4>
                  <p className="text-sm text-gray-400">{booking.date} at {booking.time}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-accent">€{booking.price}</p>
                  <p className="text-sm text-gray-400">{booking.duration * 30} min</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                <span>Client: {booking.clientName}</span>
                <span>{booking.address}</span>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => handleAcceptBooking(booking.id)}
                  className="btn-primary flex-1"
                >
                  Accept
                </button>
                <button className="btn-secondary flex-1">
                  Decline
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Active Bookings */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Active Bookings</h3>
        <div className="space-y-4">
          {activeBookings.filter(b => b.status === 'active').map((booking) => (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card border-2 border-green-500/30"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-semibold">{booking.club}</h4>
                  <p className="text-sm text-gray-400">{booking.date} at {booking.time}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-400">€{booking.price}</p>
                  <p className="text-sm text-gray-400">{booking.duration * 30} min</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                <span>Client: {booking.clientName}</span>
                <span>{booking.address}</span>
              </div>
              
              <button
                onClick={() => handleStartSession(booking.id)}
                className="btn-primary w-full"
              >
                Start Session
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCalendar = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Set Availability</h3>
      
      <div className="card">
        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
            <div key={day} className="text-center text-sm font-medium text-gray-400">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }, (_, i) => (
            <button
              key={i}
              className="h-10 rounded-lg border border-gray-600 hover:border-gray-500 transition-colors"
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
      
      <div className="card">
        <h4 className="font-semibold mb-4">Time Slots</h4>
        <div className="grid grid-cols-4 gap-2">
          {['22:00', '23:00', '00:00', '01:00', '02:00', '03:00', '04:00', '05:00'].map((time) => (
            <button
              key={time}
              className="p-3 rounded-lg border border-gray-600 hover:border-accent transition-colors"
            >
              {time}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderEarnings = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Earnings History</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <h4 className="font-semibold mb-2">This Week</h4>
          <p className="text-2xl font-bold text-accent">€{earnings.thisWeek}</p>
        </div>
        <div className="card">
          <h4 className="font-semibold mb-2">This Month</h4>
          <p className="text-2xl font-bold">€{earnings.thisMonth}</p>
        </div>
        <div className="card">
          <h4 className="font-semibold mb-2">Total</h4>
          <p className="text-2xl font-bold text-accent">€{earnings.total}</p>
        </div>
      </div>
      
      <div className="card">
        <h4 className="font-semibold mb-4">Recent Transactions</h4>
        <div className="space-y-3">
          {activeBookings.map((booking) => (
            <div key={booking.id} className="flex items-center justify-between p-3 bg-berlin-light rounded-lg">
              <div>
                <p className="font-medium">{booking.club}</p>
                <p className="text-sm text-gray-400">{booking.date}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">€{booking.price}</p>
                <p className="text-sm text-gray-400">{booking.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-berlin-dark pt-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Waiter Dashboard</h1>
            <p className="text-gray-400">Manage your bookings and earnings</p>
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
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 mb-8 bg-berlin-gray rounded-lg p-1">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: Clock },
            { id: 'calendar', label: 'Calendar', icon: Calendar },
            { id: 'earnings', label: 'Earnings', icon: Wallet }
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
          {currentView === 'dashboard' && renderDashboard()}
          {currentView === 'calendar' && renderCalendar()}
          {currentView === 'earnings' && renderEarnings()}
        </motion.div>
      </div>
    </div>
  );
};

export default WaiterDashboard;

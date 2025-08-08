import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, 
  MapPin, 
  CreditCard, 
  User, 
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Calendar,
  Euro,
  Phone,
  Mail
} from 'lucide-react';

const ClientDashboard = () => {
  const [selectedClub, setSelectedClub] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [booking, setBooking] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const clubs = [
    { id: 'berghain', name: 'Berghain', address: 'Am Wriezener Bahnhof, 10243 Berlin' },
    { id: 'watergate', name: 'Watergate', address: 'Falckensteinstraße 49, 10997 Berlin' },
    { id: 'tresor', name: 'Tresor', address: 'Köpenicker Str. 70, 10179 Berlin' },
    { id: 'sisyphos', name: 'Sisyphos', address: 'Hauptstraße 15, 10317 Berlin' },
    { id: 'katerblau', name: 'Kater Blau', address: 'Holzmarktstraße 25, 10243 Berlin' },
    { id: 'griessmuehle', name: 'Griessmuehle', address: 'Sonnenallee 221, 12059 Berlin' }
  ];

  const timeSlots = [
    '22:00', '22:30', '23:00', '23:30', '00:00', '00:30', '01:00', '01:30',
    '02:00', '02:30', '03:00', '03:30', '04:00', '04:30', '05:00', '05:30'
  ];

  const calculatePrice = () => {
    if (!selectedDate || !selectedDuration) return 0;
    
    const date = new Date(selectedDate);
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 5 || dayOfWeek === 6 || dayOfWeek === 0;
    const basePrice = isWeekend ? 12 : 10;
    
    return basePrice * selectedDuration;
  };

  const handleBooking = async () => {
    setIsProcessing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newBooking = {
      id: Math.random().toString(36).substr(2, 9),
      club: selectedClub,
      date: selectedDate,
      time: selectedTime,
      duration: selectedDuration,
      price: calculatePrice(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    setBooking(newBooking);
    setCurrentStep(4);
    setIsProcessing(false);
  };

  const getCurrentStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold mb-4">Select Club</h2>
              <div className="grid gap-4">
                {clubs.map((club) => (
                  <button
                    key={club.id}
                    onClick={() => setSelectedClub(club)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedClub?.id === club.id
                        ? 'border-accent bg-accent/10'
                        : 'border-gray-600 hover:border-gray-500'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-left">
                        <h3 className="font-semibold">{club.name}</h3>
                        <p className="text-sm text-gray-400">{club.address}</p>
                      </div>
                      <MapPin className="w-5 h-5 text-gray-400" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold mb-4">Select Date & Time</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="input-field w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Time</label>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-3 rounded-lg border transition-all ${
                          selectedTime === time
                            ? 'border-accent bg-accent text-white'
                            : 'border-gray-600 hover:border-gray-500'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Duration (30-min blocks)</label>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setSelectedDuration(Math.max(1, selectedDuration - 1))}
                      className="w-10 h-10 rounded-lg border border-gray-600 hover:border-gray-500 flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="text-lg font-semibold">{selectedDuration}</span>
                    <button
                      onClick={() => setSelectedDuration(selectedDuration + 1)}
                      className="w-10 h-10 rounded-lg border border-gray-600 hover:border-gray-500 flex items-center justify-center"
                    >
                      +
                    </button>
                    <span className="text-gray-400">({selectedDuration * 30} minutes)</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold mb-4">Booking Summary</h2>
              
              <div className="card space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Club</span>
                  <span className="font-semibold">{selectedClub?.name}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Date & Time</span>
                  <span className="font-semibold">{selectedDate} at {selectedTime}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Duration</span>
                  <span className="font-semibold">{selectedDuration * 30} minutes</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Price per 30min</span>
                  <span className="font-semibold">€{new Date(selectedDate).getDay() === 5 || new Date(selectedDate).getDay() === 6 || new Date(selectedDate).getDay() === 0 ? 12 : 10}</span>
                </div>
                
                <div className="border-t border-gray-700 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">Total</span>
                    <span className="text-2xl font-bold text-accent">€{calculatePrice()}</span>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold text-yellow-400 mb-1">Important Notice</p>
                    <p className="text-gray-300">
                      • 1 booking = 1 person only<br/>
                      • No refunds if denied entry<br/>
                      • Refund only if waiter fails to show<br/>
                      • Arrive 10 minutes before your time
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="text-center">
              <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
              <p className="text-gray-300 mb-6">Your waiter will be in touch soon</p>
              
              <div className="card text-left">
                <h3 className="font-semibold mb-4">Booking Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Booking ID</span>
                    <span className="font-mono">{booking?.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Club</span>
                    <span>{booking?.club?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Date & Time</span>
                    <span>{booking?.date} at {booking?.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Duration</span>
                    <span>{booking?.duration * 30} minutes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Paid</span>
                    <span className="font-semibold">€{booking?.price}</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-900/20 border border-blue-600/30 rounded-lg p-4 mt-6">
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-blue-400 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold text-blue-400 mb-1">What's Next?</p>
                    <p className="text-gray-300">
                      • You'll receive a notification when your waiter arrives<br/>
                      • Arrive 10 minutes before your scheduled time<br/>
                      • Your waiter will be waiting at the entrance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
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
            <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>
            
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
                Don't have an account?{' '}
                <button className="text-accent hover:text-accent-hover">
                  Sign up
                </button>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-berlin-dark pt-20 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                currentStep >= step ? 'bg-accent text-white' : 'bg-gray-700 text-gray-400'
              }`}>
                {step}
              </div>
              {step < 4 && (
                <div className={`w-16 h-1 mx-2 ${
                  currentStep > step ? 'bg-accent' : 'bg-gray-700'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        {getCurrentStepContent()}

        {/* Navigation Buttons */}
        {currentStep < 4 && (
          <div className="flex justify-between mt-8">
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="btn-secondary"
              >
                Back
              </button>
            )}
            
            <button
              onClick={() => {
                if (currentStep === 1 && selectedClub) {
                  setCurrentStep(2);
                } else if (currentStep === 2 && selectedDate && selectedTime) {
                  setCurrentStep(3);
                } else if (currentStep === 3) {
                  handleBooking();
                }
              }}
              disabled={
                (currentStep === 1 && !selectedClub) ||
                (currentStep === 2 && (!selectedDate || !selectedTime)) ||
                isProcessing
              }
              className="btn-primary ml-auto"
            >
              {isProcessing ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Processing...
                </div>
              ) : currentStep === 3 ? (
                'Confirm Booking'
              ) : (
                'Continue'
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientDashboard;

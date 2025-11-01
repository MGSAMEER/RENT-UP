import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  CreditCard,
  Download,
  Share2,
  MessageSquare,
  AlertCircle,
  CheckCircle,
  XCircle,
  Car,
  Navigation,
  Star,
  ArrowLeft
} from 'lucide-react';

const BookingDetails = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showExtendModal, setShowExtendModal] = useState(false);

  useEffect(() => {
    fetchBookingDetails();
  }, [bookingId]);

  const fetchBookingDetails = async () => {
    try {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        setBooking({
          id: bookingId,
          bookingNumber: 'RNT-2024-001',
          status: 'confirmed',
          vehicle: {
            id: '1',
            name: 'Maruti Suzuki Swift',
            image: '/api/placeholder/300/200',
            type: 'Hatchback',
            year: 2023,
            fuelType: 'Petrol',
            transmission: 'Manual',
            licensePlate: 'MH 12 AB 1234'
          },
          user: {
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+91 9876543210',
            drivingLicense: 'MH1420110012345'
          },
          pickup: {
            date: '2024-01-20',
            time: '10:00 AM',
            location: 'Bandra West, Mumbai',
            address: '123 Linking Road, Bandra West, Mumbai - 400050'
          },
          dropoff: {
            date: '2024-01-22',
            time: '10:00 AM',
            location: 'Bandra West, Mumbai',
            address: '123 Linking Road, Bandra West, Mumbai - 400050'
          },
          duration: '2 days',
          pricing: {
            baseRate: 2400,
            insurance: 200,
            taxes: 312,
            discount: 100,
            total: 2812
          },
          payment: {
            method: 'Credit Card',
            cardLast4: '1234',
            transactionId: 'TXN123456789',
            paidAmount: 2812,
            status: 'completed'
          },
          createdAt: '2024-01-18T10:30:00Z',
          updatedAt: '2024-01-18T10:30:00Z'
        });
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching booking details:', error);
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="w-4 h-4" />;
      case 'active': return <Clock className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const handleCancelBooking = async () => {
    // Implement cancellation logic
    console.log('Cancelling booking:', bookingId);
    setShowCancelModal(false);
  };

  const handleExtendBooking = async () => {
    // Implement extension logic
    console.log('Extending booking:', bookingId);
    setShowExtendModal(false);
  };

  const downloadInvoice = () => {
    // Implement download logic
    console.log('Downloading invoice for booking:', bookingId);
  };

  const shareBooking = () => {
    // Implement sharing logic
    if (navigator.share) {
      navigator.share({
        title: `Booking ${booking.bookingNumber}`,
        text: `My vehicle booking details for ${booking.vehicle.name}`,
        url: window.location.href
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Booking not found</h2>
          <p className="text-gray-600 mb-4">The booking you're looking for doesn't exist or has been removed.</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => navigate(-1)}
                className="mr-4 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Booking Details</h1>
                <p className="text-sm text-gray-600">#{booking.bookingNumber}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                {getStatusIcon(booking.status)}
                <span className="ml-1 capitalize">{booking.status}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Vehicle Details */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Details</h2>
              <div className="flex items-start space-x-4">
                <img
                  src={booking.vehicle.image}
                  alt={booking.vehicle.name}
                  className="w-24 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{booking.vehicle.name}</h3>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                    <span>{booking.vehicle.type}</span>
                    <span>•</span>
                    <span>{booking.vehicle.year}</span>
                    <span>•</span>
                    <span>{booking.vehicle.fuelType}</span>
                    <span>•</span>
                    <span>{booking.vehicle.transmission}</span>
                  </div>
                  <div className="mt-2 text-sm text-gray-600">
                    <span className="font-medium">License Plate:</span> {booking.vehicle.licensePlate}
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Timeline */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Booking Timeline</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-gray-900">Pickup</h3>
                      <span className="text-sm text-gray-600">{booking.pickup.date}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{booking.pickup.time}</p>
                    <p className="text-sm text-gray-600">{booking.pickup.address}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-gray-900">Drop-off</h3>
                      <span className="text-sm text-gray-600">{booking.dropoff.date}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{booking.dropoff.time}</p>
                    <p className="text-sm text-gray-600">{booking.dropoff.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Details */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Details</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Rate ({booking.duration})</span>
                  <span className="font-medium">₹{booking.pricing.baseRate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Insurance</span>
                  <span className="font-medium">₹{booking.pricing.insurance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Taxes & Fees</span>
                  <span className="font-medium">₹{booking.pricing.taxes}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span className="font-medium">-₹{booking.pricing.discount}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total Amount</span>
                    <span>₹{booking.pricing.total}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CreditCard className="w-5 h-5 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      {booking.payment.method} ending in {booking.payment.cardLast4}
                    </span>
                  </div>
                  <span className="text-sm text-green-600 font-medium">Paid</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button
                  onClick={downloadInvoice}
                  className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Invoice</span>
                </button>
                <button
                  onClick={shareBooking}
                  className="w-full flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share Booking</span>
                </button>
                <button
                  onClick={() => navigate('/support')}
                  className="w-full flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Get Support</span>
                </button>
              </div>
            </div>

            {/* Booking Actions */}
            {booking.status === 'confirmed' && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Booking Actions</h2>
                <div className="space-y-3">
                  <button
                    onClick={() => setShowExtendModal(true)}
                    className="w-full flex items-center justify-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Clock className="w-4 h-4" />
                    <span>Extend Booking</span>
                  </button>
                  <button
                    onClick={() => setShowCancelModal(true)}
                    className="w-full flex items-center justify-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Cancel Booking</span>
                  </button>
                </div>
              </div>
            )}

            {/* Contact Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-600">{booking.user.name}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-600">{booking.user.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-600">{booking.user.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-md w-full mx-4 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Cancel Booking</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to cancel this booking? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Keep Booking
              </button>
              <button
                onClick={handleCancelBooking}
                className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Cancel Booking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Extend Modal */}
      {showExtendModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-md w-full mx-4 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Extend Booking</h2>
            <p className="text-gray-600 mb-4">
              Extend your booking duration:
            </p>
            <div className="space-y-3 mb-6">
              <label className="block">
                <span className="text-sm font-medium text-gray-700">New Drop-off Date</span>
                <input
                  type="date"
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  min={booking.dropoff.date}
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-gray-700">New Drop-off Time</span>
                <input
                  type="time"
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  defaultValue="10:00"
                />
              </label>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowExtendModal(false)}
                className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleExtendBooking}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Extend Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingDetails;

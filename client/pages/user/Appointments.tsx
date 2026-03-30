import { MainLayout } from '@/components/layout/MainLayout';
import { useData, AppointmentType } from '@/contexts/data';
import { useAuth } from '@/contexts/auth';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, MapPin, Star, Phone, Mail, Stethoscope, Search, CheckCircle, X } from 'lucide-react';

export default function UserAppointments() {
  const { isAuthenticated, user } = useAuth();
  const { doctors, appointments, addAppointment, cancelAppointment } = useData();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpecialization, setFilterSpecialization] = useState<string>('All');
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    type: 'Check-up' as AppointmentType,
    reason: '',
  });

  if (!isAuthenticated || user?.role !== 'user') {
    navigate('/login');
    return null;
  }

  const filteredDoctors = doctors.filter(
    (doctor) =>
      (doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterSpecialization === 'All' || doctor.specialization === filterSpecialization)
  );

  const userAppointments = appointments.filter(apt => apt.userId === user?.id);

  const handleBookAppointment = (doctorId: string) => {
    setSelectedDoctor(doctorId);
    setBookingData({
      date: '',
      time: '',
      type: 'Check-up',
      reason: '',
    });
    setShowBookingModal(true);
  };

  const submitBooking = () => {
    if (selectedDoctor && bookingData.date && bookingData.time) {
      const doctor = doctors.find(d => d.id === selectedDoctor);
      if (doctor) {
        addAppointment({
          userId: user?.id || '',
          doctorId: selectedDoctor,
          doctorName: doctor.name,
          date: bookingData.date,
          time: bookingData.time,
          type: bookingData.type,
          location: doctor.hospitalAffiliation,
          status: 'Scheduled',
        });
        setShowBookingModal(false);
      }
    }
  };

  const specializations = ['All', ...new Set(doctors.map(d => d.specialization))];

  const getAvailableTimes = () => {
    return ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border">
          <button className="px-4 py-2 font-semibold text-foreground border-b-2 border-primary">
            Book Appointment
          </button>
          <button className="px-4 py-2 font-semibold text-muted-foreground hover:text-foreground">
            My Appointments ({userAppointments.length})
          </button>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Book an Appointment</h1>
          <p className="text-muted-foreground">
            Find and book appointments with our network of healthcare professionals
          </p>
        </div>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search doctors by name or specialization..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <select
            value={filterSpecialization}
            onChange={(e) => setFilterSpecialization(e.target.value)}
            className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            {specializations.map((spec) => (
              <option key={spec} value={spec}>
                {spec}
              </option>
            ))}
          </select>
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="bg-white rounded-lg border border-border overflow-hidden hover:shadow-lg transition">
                {/* Header */}
                <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-4 border-b border-border">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{doctor.name}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <Stethoscope className="w-4 h-4" />
                        {doctor.specialization}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                      <Star className="w-4 h-4 text-yellow-500" fill="currentColor" />
                      <span className="text-sm font-semibold text-yellow-700">{doctor.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{doctor.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    {doctor.phone}
                  </div>
                  <div className="text-sm">
                    <p className="text-muted-foreground">Experience</p>
                    <p className="font-semibold text-foreground">{doctor.experience} years</p>
                  </div>
                  <div className="text-sm">
                    <p className="text-muted-foreground">Hospital</p>
                    <p className="font-semibold text-foreground text-xs">{doctor.hospitalAffiliation}</p>
                  </div>

                  {/* Available Times Preview */}
                  <div className="pt-3 border-t border-border">
                    <p className="text-xs font-semibold text-muted-foreground mb-2">Available Times</p>
                    <div className="flex flex-wrap gap-1">
                      {doctor.schedule.slice(0, 3).map((slot, i) => (
                        <span key={i} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                          {slot.day}
                        </span>
                      ))}
                      {doctor.schedule.length > 3 && (
                        <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          +{doctor.schedule.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="p-4 border-t border-border">
                  <Button
                    onClick={() => handleBookAppointment(doctor.id)}
                    className="w-full bg-primary hover:bg-primary/90"
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Appointment
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Stethoscope className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-lg text-muted-foreground">No doctors found matching your search.</p>
          </div>
        )}

        {/* My Appointments Section */}
        {userAppointments.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Your Upcoming Appointments</h2>
            <div className="space-y-4">
              {userAppointments.filter(apt => apt.status === 'Scheduled').map((apt) => (
                <div key={apt.id} className="bg-white rounded-lg border border-border p-6 hover:shadow-lg transition">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{apt.doctorName}</h3>
                      <p className="text-sm text-muted-foreground">{apt.type}</p>
                    </div>
                    <button
                      onClick={() => cancelAppointment(apt.id)}
                      className="p-2 hover:bg-red-50 rounded transition text-red-600"
                      title="Cancel"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Date</p>
                        <p className="font-semibold text-foreground">{apt.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Time</p>
                        <p className="font-semibold text-foreground">{apt.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Location</p>
                        <p className="font-semibold text-foreground text-sm">{apt.location}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-green-600 font-semibold">
                    <CheckCircle className="w-5 h-5" />
                    Confirmed
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Booking Modal */}
        {showBookingModal && selectedDoctor && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full max-h-96 overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-2xl font-bold text-foreground">Book Appointment</h2>
                  <button
                    onClick={() => setShowBookingModal(false)}
                    className="text-muted-foreground hover:text-foreground text-2xl"
                  >
                    ✕
                  </button>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="text-sm text-muted-foreground">Doctor:</p>
                  <p className="font-semibold text-foreground">
                    {doctors.find(d => d.id === selectedDoctor)?.name}
                  </p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitBooking();
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Appointment Date
                    </label>
                    <input
                      type="date"
                      value={bookingData.date}
                      onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Time
                    </label>
                    <select
                      value={bookingData.time}
                      onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    >
                      <option value="">Select a time</option>
                      {getAvailableTimes().map((time) => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Appointment Type
                    </label>
                    <select
                      value={bookingData.type}
                      onChange={(e) => setBookingData({ ...bookingData, type: e.target.value as AppointmentType })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="Blood Donation">Blood Donation</option>
                      <option value="Check-up">Check-up</option>
                      <option value="Consultation">Consultation</option>
                      <option value="Follow-up">Follow-up</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Reason/Notes (Optional)
                    </label>
                    <textarea
                      value={bookingData.reason}
                      onChange={(e) => setBookingData({ ...bookingData, reason: e.target.value })}
                      placeholder="Any additional information..."
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                      rows={3}
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
                      Confirm Booking
                    </Button>
                    <Button
                      type="button"
                      onClick={() => setShowBookingModal(false)}
                      variant="outline"
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

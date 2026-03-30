import { MainLayout } from '@/components/layout/MainLayout';
import { useAuth } from '@/contexts/auth';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Calendar, Droplet, Heart, Clock } from 'lucide-react';

export default function UserDashboard() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated || user?.role !== 'user') {
    navigate('/login');
    return null;
  }

  const recentRequests = [
    {
      type: 'O+',
      location: 'City Hospital',
      units: 2,
      date: 'Today',
      status: 'Urgent',
    },
    {
      type: 'AB-',
      location: 'St. Mary Medical',
      units: 1,
      date: 'Yesterday',
      status: 'Pending',
    },
    {
      type: 'B+',
      location: 'Community Health Center',
      units: 3,
      date: '2 days ago',
      status: 'Fulfilled',
    },
  ];

  const upcomingAppointments = [
    {
      doctor: 'Dr. Sarah Johnson',
      date: 'Tomorrow',
      time: '10:00 AM',
      type: 'Blood Donation',
      location: 'Main Clinic',
    },
    {
      doctor: 'Dr. Michael Chen',
      date: 'March 20',
      time: '2:30 PM',
      type: 'Check-up',
      location: 'Medical Center',
    },
  ];

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground">
            Hi, <span className="text-primary">{user.name}!</span>
          </h1>
          <p className="text-muted-foreground mt-2">Your health and donation dashboard</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-lg border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <Heart className="w-8 h-8 text-secondary" />
              <span className="text-green-600 text-sm font-semibold">+1 this month</span>
            </div>
            <p className="text-muted-foreground text-sm mb-2">Total Donations</p>
            <p className="text-3xl font-bold text-foreground">3</p>
          </div>

          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <Calendar className="w-8 h-8 text-primary" />
              <span className="text-amber-600 text-sm font-semibold">Eligible in 56 days</span>
            </div>
            <p className="text-muted-foreground text-sm mb-2">Next Donation</p>
            <p className="text-3xl font-bold text-foreground">Scheduled</p>
          </div>

          <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <AlertCircle className="w-8 h-8 text-accent" />
              <span className="text-blue-600 text-sm font-semibold">2 Active</span>
            </div>
            <p className="text-muted-foreground text-sm mb-2">Blood Requests</p>
            <p className="text-3xl font-bold text-foreground">Matching</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Blood Requests */}
          <div className="bg-white rounded-lg border border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">Recent Blood Requests</h2>
              <button
                onClick={() => navigate('/user/requests')}
                className="text-primary hover:underline text-sm font-semibold"
              >
                View All
              </button>
            </div>
            <div className="space-y-4">
              {recentRequests.map((request, index) => (
                <div key={index} className="flex items-center justify-between pb-4 border-b border-border last:border-b-0">
                  <div className="flex items-center gap-4">
                    <div className="bg-secondary/10 rounded-full p-3">
                      <Droplet className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{request.type} Blood Needed</p>
                      <p className="text-sm text-muted-foreground">{request.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-secondary">{request.units} Units</p>
                    <span
                      className={`text-xs px-2 py-1 rounded mt-1 inline-block ${
                        request.status === 'Urgent'
                          ? 'bg-red-100 text-red-700'
                          : request.status === 'Pending'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {request.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div className="bg-white rounded-lg border border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">Upcoming Appointments</h2>
              <button
                onClick={() => navigate('/user/appointments')}
                className="text-primary hover:underline text-sm font-semibold"
              >
                View All
              </button>
            </div>
            <div className="space-y-4">
              {upcomingAppointments.map((apt, index) => (
                <div key={index} className="pb-4 border-b border-border last:border-b-0">
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-semibold text-foreground">{apt.doctor}</p>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                      {apt.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {apt.date} at {apt.time}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{apt.location}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-border p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">Want to Save Lives?</h3>
          <p className="text-muted-foreground mb-6">
            Schedule a blood donation appointment or respond to urgent blood requests
          </p>
          <button
            onClick={() => navigate('/user/donate')}
            className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            Schedule Donation
          </button>
        </div>
      </div>
    </MainLayout>
  );
}

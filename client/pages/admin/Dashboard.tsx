import { MainLayout } from '@/components/layout/MainLayout';
import { useAuth } from '@/contexts/auth';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Users, Stethoscope, Droplet, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated || user?.role !== 'admin') {
    navigate('/login');
    return null;
  }

  const stats = [
    {
      label: 'Total Patients',
      value: '2,847',
      change: '+12%',
      icon: Users,
      color: 'text-blue-600',
    },
    {
      label: 'Active Doctors',
      value: '128',
      change: '+5%',
      icon: Stethoscope,
      color: 'text-secondary',
    },
    {
      label: 'Blood Donors',
      value: '1,236',
      change: '+8%',
      icon: Droplet,
      color: 'text-red-600',
    },
    {
      label: 'Pending Alerts',
      value: '24',
      change: '-3%',
      icon: AlertCircle,
      color: 'text-orange-600',
    },
  ];

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2">Manage your healthcare operations</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white rounded-lg border border-border p-6 hover:shadow-lg transition">
                <div className="flex items-start justify-between mb-4">
                  <div className={`${stat.color}`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <span className="text-green-600 text-sm font-semibold">{stat.change}</span>
                </div>
                <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Blood Alerts */}
          <div className="bg-white rounded-lg border border-border p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Recent Blood Alerts</h2>
            <div className="space-y-4">
              {[
                { type: 'O-', units: 10, hospital: 'Central Hospital', urgent: true },
                { type: 'AB+', units: 5, hospital: 'St. Mary Hospital', urgent: true },
                { type: 'B-', units: 8, hospital: 'City Medical Center', urgent: false },
              ].map((alert, index) => (
                <div key={index} className="flex items-center justify-between pb-4 border-b border-border last:border-b-0">
                  <div>
                    <p className="font-semibold text-foreground">{alert.type} Blood Type</p>
                    <p className="text-sm text-muted-foreground">{alert.hospital}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-secondary">{alert.units} Units</p>
                    {alert.urgent && (
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded mt-1 inline-block">
                        Urgent
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div className="bg-white rounded-lg border border-border p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Upcoming Appointments</h2>
            <div className="space-y-4">
              {[
                { doctor: 'Dr. Sarah Johnson', time: '10:00 AM', type: 'Blood Donation' },
                { doctor: 'Dr. Michael Chen', time: '2:30 PM', type: 'Check-up' },
                { doctor: 'Dr. Emily Watson', time: '4:00 PM', type: 'Consultation' },
              ].map((apt, index) => (
                <div key={index} className="flex items-center justify-between pb-4 border-b border-border last:border-b-0">
                  <div>
                    <p className="font-semibold text-foreground">{apt.doctor}</p>
                    <p className="text-sm text-muted-foreground">{apt.type}</p>
                  </div>
                  <p className="font-medium text-primary">{apt.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

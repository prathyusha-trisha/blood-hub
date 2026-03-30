import { MainLayout } from '@/components/layout/MainLayout';
import { useAuth } from '@/contexts/auth';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Heart, Users, Calendar, Droplet, AlertCircle, TrendingUp } from 'lucide-react';
import { useEffect } from 'react';

export default function Index() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Smooth scroll to section when hash changes
  useEffect(() => {
    const hash = location.hash.slice(1); // Remove '#'
    if (hash) {
      const element = document.getElementById(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location.hash]);

  if (isAuthenticated && user) {
    return (
      <MainLayout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-foreground mb-4">
              Welcome back, <span className="text-primary">{user.name}!</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              {user.role === 'admin' ? 'Manage your healthcare operations' : 'Access your health records and appointments'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {user.role === 'admin' ? (
              <>
                <div
                  onClick={() => navigate('/admin/patients')}
                  className="bg-white rounded-lg border border-border p-6 hover:shadow-lg transition cursor-pointer"
                >
                  <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Manage Patients</h3>
                  <p className="text-muted-foreground text-sm">View and manage patient information</p>
                </div>
                <div
                  onClick={() => navigate('/admin/doctors')}
                  className="bg-white rounded-lg border border-border p-6 hover:shadow-lg transition cursor-pointer"
                >
                  <div className="bg-secondary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Doctor Details</h3>
                  <p className="text-muted-foreground text-sm">Access doctor information and schedules</p>
                </div>
                <div
                  onClick={() => navigate('/admin/donors')}
                  className="bg-white rounded-lg border border-border p-6 hover:shadow-lg transition cursor-pointer"
                >
                  <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Droplet className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Blood Donors</h3>
                  <p className="text-muted-foreground text-sm">Manage registered blood donors</p>
                </div>
                <div
                  onClick={() => navigate('/admin/alerts')}
                  className="bg-white rounded-lg border border-border p-6 hover:shadow-lg transition cursor-pointer md:col-span-1"
                >
                  <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <AlertCircle className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Blood Alerts</h3>
                  <p className="text-muted-foreground text-sm">View urgent blood requirement alerts</p>
                </div>
              </>
            ) : (
              <>
                <div
                  onClick={() => navigate('/user/dashboard')}
                  className="bg-white rounded-lg border border-border p-6 hover:shadow-lg transition cursor-pointer"
                >
                  <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">My Dashboard</h3>
                  <p className="text-muted-foreground text-sm">View your health information</p>
                </div>
                <div
                  onClick={() => navigate('/user/requests')}
                  className="bg-white rounded-lg border border-border p-6 hover:shadow-lg transition cursor-pointer"
                >
                  <div className="bg-secondary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <AlertCircle className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Blood Requests</h3>
                  <p className="text-muted-foreground text-sm">View and respond to blood requests</p>
                </div>
                <div
                  onClick={() => navigate('/user/appointments')}
                  className="bg-white rounded-lg border border-border p-6 hover:shadow-lg transition cursor-pointer"
                >
                  <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Calendar className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Appointments</h3>
                  <p className="text-muted-foreground text-sm">Book and manage appointments</p>
                </div>
                <div
                  onClick={() => navigate('/user/donate')}
                  className="bg-white rounded-lg border border-border p-6 hover:shadow-lg transition cursor-pointer md:col-span-1"
                >
                  <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Droplet className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Donate Blood</h3>
                  <p className="text-muted-foreground text-sm">Schedule a blood donation appointment</p>
                </div>
              </>
            )}
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Save Lives Through Blood <span className="text-primary">Donation</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                BloodHub connects blood donors with patients in need. Access blood requests, book appointments, and manage your health information all in one place.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => navigate('/register')}
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-3 text-lg"
                >
                  Get Started
                </Button>
                <Button
                  onClick={() => navigate('/login')}
                  variant="outline"
                  className="px-8 py-3 text-lg border-primary text-primary hover:bg-primary/5"
                >
                  Login
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white rounded-3xl shadow-2xl p-8 border border-border">
                <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl h-96 flex items-center justify-center">
                  <Heart className="w-32 h-32 text-primary opacity-20" fill="currentColor" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-foreground mb-4">
            Key Features
          </h2>
          <p className="text-center text-muted-foreground text-lg mb-16">
            Everything you need to manage blood donations and healthcare appointments
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: 'Blood Request Management',
                description: 'Quick access to blood requests and donation opportunities',
                color: 'text-secondary',
              },
              {
                icon: Calendar,
                title: 'Appointment Booking',
                description: 'Schedule and manage your health appointments with ease',
                color: 'text-accent',
              },
              {
                icon: Users,
                title: 'Doctor Network',
                description: 'Connect with qualified healthcare professionals',
                color: 'text-primary',
              },
              {
                icon: Droplet,
                title: 'Donor Database',
                description: 'Access to a community of registered blood donors',
                color: 'text-secondary',
              },
              {
                icon: AlertCircle,
                title: 'Emergency Alerts',
                description: 'Receive notifications for urgent blood requirements',
                color: 'text-red-600',
              },
              {
                icon: TrendingUp,
                title: 'Health Analytics',
                description: 'Track your health journey with detailed insights',
                color: 'text-accent',
              },
            ].map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition">
                  <div className={`${feature.color} mb-4`}>
                    <IconComponent className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">About BloodHub</h2>
          <p className="text-lg text-muted-foreground mb-8">
            BloodHub is a comprehensive platform designed to streamline blood donation management and healthcare services. Whether you're looking to donate blood, request blood, or manage a healthcare facility, BloodHub provides the tools you need.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white rounded-lg p-6 border border-border">
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <p className="text-muted-foreground">Active Donors</p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-border">
              <div className="text-4xl font-bold text-secondary mb-2">5K+</div>
              <p className="text-muted-foreground">Lives Saved</p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-border">
              <div className="text-4xl font-bold text-accent mb-2">50+</div>
              <p className="text-muted-foreground">Partner Hospitals</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Make a Difference?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of donors and healthcare providers on BloodHub today
          </p>
          <Button
            onClick={() => navigate('/register')}
            className="bg-white text-primary hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
          >
            Create Your Account
          </Button>
        </div>
      </section>
    </MainLayout>
  );
}

import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/auth';
import { Button } from '@/components/ui/button';
import { Heart, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = user
    ? user.role === 'admin'
      ? [
          { label: 'Dashboard', href: '/admin/dashboard' },
          { label: 'Patients', href: '/admin/patients' },
          { label: 'Doctors', href: '/admin/doctors' },
          { label: 'Blood Donors', href: '/admin/donors' },
          { label: 'Alerts', href: '/admin/alerts' },
        ]
      : [
          { label: 'Dashboard', href: '/user/dashboard' },
          { label: 'Blood Requests', href: '/user/requests' },
          { label: 'Appointments', href: '/user/appointments' },
          { label: 'Donate Blood', href: '/user/donate' },
        ]
    : [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/#about' },
      { label: 'Features', href: '/#features' },
    ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-primary rounded-full p-2 group-hover:bg-primary/90 transition-colors">
                <Heart className="w-6 h-6 text-white" fill="white" />
              </div>
              <span className="text-xl font-bold text-primary hidden sm:block">BloodHub</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right side buttons */}
            <div className="hidden md:flex items-center gap-4">
              {user ? (
                <>
                  <div className="text-sm">
                    <p className="font-semibold text-foreground">{user.name}</p>
                    <p className="text-muted-foreground text-xs uppercase">{user.role}</p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2">
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <Button variant="ghost">Login</Button>
                  </Link>
                  <Link to="/register">
                    <Button className="bg-primary hover:bg-primary/90">Register</Button>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-border">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block py-2 text-foreground hover:text-primary transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {user ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full justify-start gap-2 mt-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              ) : (
                <div className="flex gap-2 mt-4">
                  <Link to="/login" className="flex-1">
                    <Button variant="ghost" className="w-full">Login</Button>
                  </Link>
                  <Link to="/register" className="flex-1">
                    <Button className="w-full bg-primary hover:bg-primary/90">Register</Button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5" fill="currentColor" />
                BloodHub
              </h3>
              <p className="text-muted-foreground text-sm">
                Connecting donors with those in need of blood donation services.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/" className="hover:text-primary transition">Home</a></li>
                <li><a href="/#about" className="hover:text-primary transition">About</a></li>
                <li><a href="/#features" className="hover:text-primary transition">Features</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">For Users</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/login" className="hover:text-primary transition">Login</a></li>
                <li><a href="/register" className="hover:text-primary transition">Register</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Email: info@bloodhub.com</li>
                <li>Phone: 1-800-BLOOD-HUB</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 BloodHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

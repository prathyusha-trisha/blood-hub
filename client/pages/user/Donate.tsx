import { MainLayout } from '@/components/layout/MainLayout';
import { useData, BloodType } from '@/contexts/data';
import { useAuth } from '@/contexts/auth';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Droplet, Heart, Calendar, CheckCircle, AlertCircle, MapPin, Clock, Zap } from 'lucide-react';

export default function UserDonate() {
  const { isAuthenticated, user } = useAuth();
  const { donors, addDonor } = useData();
  const navigate = useNavigate();
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [isDonor, setIsDonor] = useState(false);
  const [formData, setFormData] = useState({
    bloodType: 'O+' as BloodType,
    weight: 65,
    lastDonation: '',
  });

  if (!isAuthenticated || user?.role !== 'user') {
    navigate('/login');
    return null;
  }

  const userDonor = donors.find(d => d.email === user?.email);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isDonor) {
      addDonor({
        name: user?.name || '',
        email: user?.email || '',
        phone: '555-0000',
        bloodType: formData.bloodType,
        age: 30,
        donationCount: 0,
        lastDonation: 'Never',
        nextEligible: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'Active',
      });
      setIsDonor(true);
    }
    setShowRegistrationModal(false);
  };

  const donationBenefits = [
    {
      icon: Heart,
      title: 'Save Lives',
      description: 'Your donation can help save up to 3 lives',
      color: 'text-red-600',
    },
    {
      icon: Zap,
      title: 'Good Health',
      description: 'Donation can improve your cardiovascular health',
      color: 'text-yellow-600',
    },
    {
      icon: Calendar,
      title: 'Free Health Check',
      description: 'Complete health screening before each donation',
      color: 'text-primary',
    },
    {
      icon: Droplet,
      title: 'Help Others',
      description: 'Be part of a community of donors',
      color: 'text-secondary',
    },
  ];

  const eligibilityCriteria = [
    { criterion: 'Age', status: true, detail: '18-65 years old' },
    { criterion: 'Weight', status: true, detail: 'Minimum 50 kg' },
    { criterion: 'Health', status: true, detail: 'No infectious diseases' },
    { criterion: 'Last Donation', status: true, detail: 'At least 56 days apart' },
    { criterion: 'Medications', status: true, detail: 'No blood thinners' },
  ];

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Save Lives Through Blood Donation</h1>
          <p className="text-muted-foreground text-lg">
            Register as a blood donor and help patients in need
          </p>
        </div>

        {userDonor ? (
          <>
            {/* Donor Welcome Section */}
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20 p-8 mb-12">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Welcome, Donor!</h2>
                  <p className="text-muted-foreground">
                    Thank you for registering as a blood donor. Your contribution helps save lives in our community.
                  </p>
                </div>
              </div>
            </div>

            {/* Donation Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-white rounded-lg border border-border p-6">
                <Droplet className="w-8 h-8 text-secondary mb-3" />
                <p className="text-sm text-muted-foreground mb-1">Blood Type</p>
                <p className="text-3xl font-bold text-foreground">{userDonor.bloodType}</p>
              </div>

              <div className="bg-white rounded-lg border border-border p-6">
                <Heart className="w-8 h-8 text-red-600 mb-3" />
                <p className="text-sm text-muted-foreground mb-1">Total Donations</p>
                <p className="text-3xl font-bold text-foreground">{userDonor.donationCount}</p>
              </div>

              <div className="bg-white rounded-lg border border-border p-6">
                <Calendar className="w-8 h-8 text-primary mb-3" />
                <p className="text-sm text-muted-foreground mb-1">Last Donation</p>
                <p className="text-lg font-bold text-foreground">{userDonor.lastDonation}</p>
              </div>

              <div className="bg-white rounded-lg border border-border p-6">
                <CheckCircle className="w-8 h-8 text-green-600 mb-3" />
                <p className="text-sm text-muted-foreground mb-1">Status</p>
                <p className="text-lg font-bold text-green-600">{userDonor.status}</p>
              </div>
            </div>

            {/* Next Donation Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-12">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-1">Next Eligible Donation Date</h3>
                  <p className="text-blue-700 text-sm mb-4">
                    You are eligible to donate again on <strong>{userDonor.nextEligible}</strong>
                  </p>
                  <Button className="bg-primary hover:bg-primary/90">
                    Schedule Next Donation
                  </Button>
                </div>
              </div>
            </div>

            {/* Schedule New Donation */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">Schedule Your Next Donation</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    center: 'Central Blood Donation Center',
                    address: '123 Health Ave, Downtown',
                    hours: '9:00 AM - 5:00 PM',
                    nextAvailable: 'March 20, 2024',
                  },
                  {
                    center: 'Community Health Services',
                    address: '456 Medical Blvd, Midtown',
                    hours: '8:00 AM - 6:00 PM',
                    nextAvailable: 'March 21, 2024',
                  },
                ].map((center, i) => (
                  <div key={i} className="bg-white rounded-lg border border-border p-6 hover:shadow-lg transition">
                    <h3 className="text-lg font-semibold text-foreground mb-3">{center.center}</h3>
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{center.address}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{center.hours}</span>
                      </div>
                      <div className="flex items-center gap-2 text-primary">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Next available: {center.nextAvailable}</span>
                      </div>
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary/90">
                      Book Appointment
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Registration CTA */}
            <div className="bg-gradient-to-r from-primary via-secondary to-accent rounded-lg shadow-xl p-12 text-white mb-12">
              <div className="flex items-center gap-4 mb-6">
                <Droplet className="w-12 h-12 opacity-90" fill="currentColor" />
                <h2 className="text-3xl font-bold">Ready to Save Lives?</h2>
              </div>
              <p className="text-lg opacity-90 mb-8 max-w-2xl">
                Register as a blood donor today and help patients in need. Your donation can save up to 3 lives.
              </p>
              <Button
                onClick={() => setShowRegistrationModal(true)}
                className="bg-white text-primary hover:bg-gray-100 font-semibold px-8 py-3 text-lg"
              >
                Register as Donor
              </Button>
            </div>

            {/* Benefits Section */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Why Donate?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {donationBenefits.map((benefit, i) => {
                  const IconComponent = benefit.icon;
                  return (
                    <div key={i} className="bg-white rounded-lg border border-border p-6 text-center">
                      <IconComponent className={`w-12 h-12 ${benefit.color} mx-auto mb-4`} />
                      <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                      <p className="text-muted-foreground text-sm">{benefit.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Eligibility Criteria */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-8">Eligibility Criteria</h2>
              <div className="bg-white rounded-lg border border-border p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {eligibilityCriteria.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle className={`w-6 h-6 ${item.status ? 'text-green-600' : 'text-gray-400'} flex-shrink-0 mt-1`} />
                      <div>
                        <p className="font-semibold text-foreground">{item.criterion}</p>
                        <p className="text-sm text-muted-foreground">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Process Steps */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-8">Our Process</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { step: 1, title: 'Register', desc: 'Create your donor profile' },
                  { step: 2, title: 'Health Check', desc: 'Complete health screening' },
                  { step: 3, title: 'Donate', desc: 'Safe and quick blood donation' },
                  { step: 4, title: 'Save Lives', desc: 'Your blood helps patients' },
                ].map((item, i) => (
                  <div key={i} className="relative">
                    <div className="bg-white rounded-lg border border-border p-6 text-center">
                      <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mx-auto mb-4">
                        {item.step}
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    {i < 3 && (
                      <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-primary/20 transform -translate-y-1/2" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-gray-50 rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {[
                  {
                    q: 'How long does the donation process take?',
                    a: 'The entire process takes about 1 hour, including registration, health screening, and donation (which takes 8-10 minutes).',
                  },
                  {
                    q: 'Is blood donation safe?',
                    a: 'Yes, blood donation is completely safe. We use sterile equipment and follow strict health guidelines.',
                  },
                  {
                    q: 'How often can I donate?',
                    a: 'You can donate blood every 56 days (8 weeks) for whole blood donation.',
                  },
                  {
                    q: 'Will I feel weak after donation?',
                    a: 'Most donors feel fine immediately after donation. You may feel slight fatigue, which goes away after rest and proper hydration.',
                  },
                ].map((faq, i) => (
                  <div key={i} className="bg-white rounded-lg p-4 border border-border">
                    <p className="font-semibold text-foreground mb-2">{faq.q}</p>
                    <p className="text-muted-foreground text-sm">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Registration Modal */}
        {showRegistrationModal && !userDonor && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full max-h-96 overflow-y-auto">
              <form onSubmit={handleRegister} className="p-6 space-y-4">
                <h2 className="text-2xl font-bold text-foreground mb-4">Register as Blood Donor</h2>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Blood Type</label>
                  <select
                    value={formData.bloodType}
                    onChange={(e) => setFormData({ ...formData, bloodType: e.target.value as BloodType })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    {(['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'] as BloodType[]).map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Weight (kg)</label>
                  <input
                    type="number"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-700">
                    By registering, you confirm that you meet all eligibility criteria and are in good health.
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
                    Register
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowRegistrationModal(false)}
                    variant="outline"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

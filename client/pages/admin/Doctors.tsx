import { MainLayout } from '@/components/layout/MainLayout';
import { useData, Specialization } from '@/contexts/data';
import { useAuth } from '@/contexts/auth';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Search, Plus, Trash2, Eye, Edit2, Mail, Phone, Briefcase, Star, Calendar } from 'lucide-react';

export default function AdminDoctors() {
  const { isAuthenticated, user } = useAuth();
  const { doctors, addDoctor, updateDoctor, deleteDoctor } = useData();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: 'General Practice' as Specialization,
    experience: 5,
    hospitalAffiliation: '',
    rating: 4.5,
  });

  if (!isAuthenticated || user?.role !== 'admin') {
    navigate('/login');
    return null;
  }

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openModal = (doctor = null) => {
    if (doctor) {
      setFormData({
        name: doctor.name,
        email: doctor.email,
        phone: doctor.phone,
        specialization: doctor.specialization,
        experience: doctor.experience,
        hospitalAffiliation: doctor.hospitalAffiliation,
        rating: doctor.rating,
      });
      setSelectedDoctor(doctor.id);
      setIsEditing(true);
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        specialization: 'General Practice',
        experience: 5,
        hospitalAffiliation: '',
        rating: 4.5,
      });
      setSelectedDoctor(null);
      setIsEditing(false);
    }
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing && selectedDoctor) {
      updateDoctor(selectedDoctor, formData);
    } else {
      addDoctor({
        ...formData,
        schedule: [
          { day: 'Monday', startTime: '09:00', endTime: '17:00', available: true },
          { day: 'Tuesday', startTime: '09:00', endTime: '17:00', available: true },
          { day: 'Wednesday', startTime: '09:00', endTime: '17:00', available: true },
          { day: 'Thursday', startTime: '09:00', endTime: '17:00', available: true },
          { day: 'Friday', startTime: '09:00', endTime: '17:00', available: true },
        ],
      });
    }
    setShowModal(false);
  };

  const doctor = selectedDoctor ? doctors.find(d => d.id === selectedDoctor) : null;

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Doctor Management</h1>
            <p className="text-muted-foreground">Manage doctor profiles, specializations, and schedules</p>
          </div>
          <Button
            onClick={() => openModal()}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Doctor
          </Button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name, email, or specialization..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc) => (
            <div key={doc.id} className="bg-white rounded-lg border border-border p-6 hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{doc.name}</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                    <Briefcase className="w-4 h-4" />
                    {doc.specialization}
                  </p>
                </div>
                <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                  <Star className="w-4 h-4 text-yellow-500" fill="currentColor" />
                  <span className="text-sm font-semibold text-yellow-700">{doc.rating}</span>
                </div>
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{doc.email}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  {doc.phone}
                </div>
                <div className="text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">Experience: {doc.experience} years</p>
                  <p className="text-xs">{doc.hospitalAffiliation}</p>
                </div>
              </div>

              <div className="border-t border-border pt-4 flex gap-2">
                <button
                  onClick={() => {
                    setSelectedDoctor(doc.id);
                    setShowModal(true);
                  }}
                  className="flex-1 p-2 hover:bg-gray-100 rounded transition flex items-center justify-center gap-2"
                  title="View Details"
                >
                  <Eye className="w-4 h-4 text-primary" />
                  View
                </button>
                <button
                  onClick={() => openModal(doc)}
                  className="flex-1 p-2 hover:bg-gray-100 rounded transition flex items-center justify-center gap-2"
                  title="Edit"
                >
                  <Edit2 className="w-4 h-4 text-blue-600" />
                  Edit
                </button>
                <button
                  onClick={() => deleteDoctor(doc.id)}
                  className="flex-1 p-2 hover:bg-gray-100 rounded transition flex items-center justify-center gap-2"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No doctors found matching your search.</p>
          </div>
        )}

        {/* Doctor Details Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {selectedDoctor && !isEditing ? (
                // View Mode
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">{doctor?.name}</h2>
                      <p className="text-muted-foreground mt-1">{doctor?.specialization}</p>
                    </div>
                    <button
                      onClick={() => setShowModal(false)}
                      className="text-muted-foreground hover:text-foreground text-2xl"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-6">
                    {/* Contact Info */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Email</p>
                          <p className="font-medium text-foreground">{doctor?.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Phone</p>
                          <p className="font-medium text-foreground">{doctor?.phone}</p>
                        </div>
                      </div>
                    </div>

                    {/* Professional Info */}
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-3">Professional Information</p>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Hospital Affiliation:</span>
                          <span className="font-medium text-foreground">{doctor?.hospitalAffiliation}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Experience:</span>
                          <span className="font-medium text-foreground">{doctor?.experience} years</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Rating:</span>
                          <span className="font-medium text-yellow-600 flex items-center gap-1">
                            <Star className="w-4 h-4" fill="currentColor" />
                            {doctor?.rating}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Schedule */}
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Weekly Schedule
                      </p>
                      <div className="space-y-2">
                        {doctor?.schedule.map((slot, i) => (
                          <div key={i} className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
                            <span className="font-medium text-foreground">{slot.day}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-muted-foreground">{slot.startTime} - {slot.endTime}</span>
                              <span className={`px-2 py-1 rounded text-xs font-medium ${slot.available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                                {slot.available ? 'Available' : 'Not Available'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <Button
                      onClick={() => openModal(doctor)}
                      className="bg-primary hover:bg-primary/90 gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit Doctor
                    </Button>
                    <Button
                      onClick={() => setShowModal(false)}
                      variant="outline"
                    >
                      Close
                    </Button>
                  </div>
                </div>
              ) : (
                // Edit/Add Mode
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    {isEditing ? 'Edit Doctor' : 'Add New Doctor'}
                  </h2>

                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="col-span-2 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                    <select
                      value={formData.specialization}
                      onChange={(e) => setFormData({ ...formData, specialization: e.target.value as Specialization })}
                      className="col-span-2 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      {['Cardiology', 'General Practice', 'Blood Bank', 'Internal Medicine', 'Surgery'].map((spec) => (
                        <option key={spec} value={spec}>{spec}</option>
                      ))}
                    </select>
                    <input
                      type="number"
                      placeholder="Experience (years)"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: parseInt(e.target.value) })}
                      className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                    <input
                      type="number"
                      placeholder="Rating (0-5)"
                      value={formData.rating}
                      onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) })}
                      step="0.1"
                      min="0"
                      max="5"
                      className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                    <input
                      type="text"
                      placeholder="Hospital Affiliation"
                      value={formData.hospitalAffiliation}
                      onChange={(e) => setFormData({ ...formData, hospitalAffiliation: e.target.value })}
                      className="col-span-2 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button type="submit" className="bg-primary hover:bg-primary/90">
                      {isEditing ? 'Update Doctor' : 'Add Doctor'}
                    </Button>
                    <Button
                      type="button"
                      onClick={() => setShowModal(false)}
                      variant="outline"
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

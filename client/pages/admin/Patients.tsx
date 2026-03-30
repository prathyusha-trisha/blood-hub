import { MainLayout } from '@/components/layout/MainLayout';
import { useData } from '@/contexts/data';
import { useAuth } from '@/contexts/auth';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Search, Plus, Trash2, Eye, Edit2, Mail, Phone, MapPin, Calendar } from 'lucide-react';

export default function AdminPatients() {
  const { isAuthenticated, user } = useAuth();
  const { patients, addPatient, updatePatient, deletePatient } = useData();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bloodType: 'O+' as const,
    age: 30,
    address: '',
    medicalHistory: '',
  });

  if (!isAuthenticated || user?.role !== 'admin') {
    navigate('/login');
    return null;
  }

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.includes(searchTerm)
  );

  const openModal = (patient = null) => {
    if (patient) {
      setFormData({
        name: patient.name,
        email: patient.email,
        phone: patient.phone,
        bloodType: patient.bloodType,
        age: patient.age,
        address: patient.address,
        medicalHistory: patient.medicalHistory.join(', '),
      });
      setSelectedPatient(patient.id);
      setIsEditing(true);
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        bloodType: 'O+',
        age: 30,
        address: '',
        medicalHistory: '',
      });
      setSelectedPatient(null);
      setIsEditing(false);
    }
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing && selectedPatient) {
      updatePatient(selectedPatient, {
        ...formData,
        medicalHistory: formData.medicalHistory.split(',').map(h => h.trim()),
      });
    } else {
      addPatient({
        ...formData,
        medicalHistory: formData.medicalHistory.split(',').map(h => h.trim()),
      });
    }
    setShowModal(false);
  };

  const patient = selectedPatient ? patients.find(p => p.id === selectedPatient) : null;

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Patient Management</h1>
            <p className="text-muted-foreground">Manage and view patient information and medical records</p>
          </div>
          <Button
            onClick={() => openModal()}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Patient
          </Button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>

        {/* Patients Table */}
        <div className="bg-white rounded-lg border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Contact</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Blood Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Age</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Last Visit</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium text-foreground">{patient.name}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      <div>{patient.email}</div>
                      <div>{patient.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                        {patient.bloodType}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">{patient.age}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{patient.lastVisit}</td>
                    <td className="px-6 py-4 flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedPatient(patient.id);
                          setShowModal(true);
                        }}
                        className="p-2 hover:bg-gray-100 rounded transition"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 text-primary" />
                      </button>
                      <button
                        onClick={() => openModal(patient)}
                        className="p-2 hover:bg-gray-100 rounded transition"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4 text-blue-600" />
                      </button>
                      <button
                        onClick={() => deletePatient(patient.id)}
                        className="p-2 hover:bg-gray-100 rounded transition"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredPatients.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No patients found matching your search.</p>
          </div>
        )}

        {/* Patient Details Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
              {selectedPatient && !isEditing ? (
                // View Mode
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <h2 className="text-2xl font-bold text-foreground">{patient?.name}</h2>
                    <button
                      onClick={() => setShowModal(false)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Email</p>
                          <p className="font-medium text-foreground">{patient?.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Phone</p>
                          <p className="font-medium text-foreground">{patient?.phone}</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Blood Type</p>
                        <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                          {patient?.bloodType}
                        </span>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Age</p>
                        <p className="font-medium text-foreground">{patient?.age} years</p>
                      </div>
                      <div className="col-span-2 flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Address</p>
                          <p className="font-medium text-foreground">{patient?.address}</p>
                        </div>
                      </div>
                      <div className="col-span-2 flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-primary mt-1" />
                        <div>
                          <p className="text-xs text-muted-foreground">Medical History</p>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {patient?.medicalHistory.map((condition, i) => (
                              <span key={i} className="bg-red-100 text-red-700 px-2 py-1 rounded text-sm">
                                {condition}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="col-span-2">
                        <p className="text-xs text-muted-foreground">Last Visit</p>
                        <p className="font-medium text-foreground">{patient?.lastVisit}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <Button
                      onClick={() => openModal(patient)}
                      className="bg-primary hover:bg-primary/90 gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit Patient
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
                    {isEditing ? 'Edit Patient' : 'Add New Patient'}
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
                      value={formData.bloodType}
                      onChange={(e) => setFormData({ ...formData, bloodType: e.target.value as any })}
                      className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    <input
                      type="number"
                      placeholder="Age"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                      className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="col-span-2 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                    <textarea
                      placeholder="Medical History (comma-separated)"
                      value={formData.medicalHistory}
                      onChange={(e) => setFormData({ ...formData, medicalHistory: e.target.value })}
                      className="col-span-2 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                      rows={3}
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button type="submit" className="bg-primary hover:bg-primary/90">
                      {isEditing ? 'Update Patient' : 'Add Patient'}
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

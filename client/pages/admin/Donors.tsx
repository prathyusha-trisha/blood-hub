import { MainLayout } from '@/components/layout/MainLayout';
import { useData, BloodType } from '@/contexts/data';
import { useAuth } from '@/contexts/auth';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Search, Plus, Trash2, Eye, Edit2, Mail, Phone, Droplet, Calendar, CheckCircle, AlertCircle } from 'lucide-react';

export default function AdminDonors() {
  const { isAuthenticated, user } = useAuth();
  const { donors, addDonor, updateDonor, deleteDonor } = useData();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBloodType, setFilterBloodType] = useState<BloodType | 'All'>('All');
  const [filterStatus, setFilterStatus] = useState<'All' | 'Active' | 'Inactive' | 'Pending'>('All');
  const [selectedDonor, setSelectedDonor] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bloodType: 'O+' as BloodType,
    age: 25,
    status: 'Active' as const,
  });

  if (!isAuthenticated || user?.role !== 'admin') {
    navigate('/login');
    return null;
  }

  const filteredDonors = donors.filter(
    (donor) =>
      (donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        donor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        donor.phone.includes(searchTerm)) &&
      (filterBloodType === 'All' || donor.bloodType === filterBloodType) &&
      (filterStatus === 'All' || donor.status === filterStatus)
  );

  const openModal = (donor = null) => {
    if (donor) {
      setFormData({
        name: donor.name,
        email: donor.email,
        phone: donor.phone,
        bloodType: donor.bloodType,
        age: donor.age,
        status: donor.status,
      });
      setSelectedDonor(donor.id);
      setIsEditing(true);
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        bloodType: 'O+',
        age: 25,
        status: 'Pending',
      });
      setSelectedDonor(null);
      setIsEditing(false);
    }
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing && selectedDonor) {
      updateDonor(selectedDonor, formData);
    } else {
      addDonor({
        ...formData,
        donationCount: 0,
        lastDonation: 'Never',
        nextEligible: new Date().toISOString().split('T')[0],
      });
    }
    setShowModal(false);
  };

  const donor = selectedDonor ? donors.find(d => d.id === selectedDonor) : null;

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-700';
      case 'Inactive':
        return 'bg-gray-100 text-gray-700';
      case 'Pending':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const bloodTypeCount = (bloodType: BloodType) => {
    return donors.filter(d => d.bloodType === bloodType).length;
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Blood Donor Management</h1>
            <p className="text-muted-foreground">Manage and track blood donors and donation records</p>
          </div>
          <Button
            onClick={() => openModal()}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Donor
          </Button>
        </div>

        {/* Blood Type Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 mb-6">
          {(['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'] as BloodType[]).map((type) => (
            <div
              key={type}
              onClick={() => setFilterBloodType(filterBloodType === type ? 'All' : type)}
              className={`p-3 rounded-lg text-center cursor-pointer transition ${
                filterBloodType === type
                  ? 'bg-primary text-white'
                  : 'bg-gray-50 border border-border hover:bg-gray-100'
              }`}
            >
              <p className="text-sm font-semibold">{type}</p>
              <p className={`text-lg font-bold ${filterBloodType === type ? '' : 'text-primary'}`}>
                {bloodTypeCount(type)}
              </p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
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

          <select
            value={filterBloodType}
            onChange={(e) => setFilterBloodType(e.target.value as any)}
            className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="All">All Blood Types</option>
            {(['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'] as BloodType[]).map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        {/* Donors Table */}
        <div className="bg-white rounded-lg border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Contact</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Blood Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Donations</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Last Donation</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredDonors.map((d) => (
                  <tr key={d.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium text-foreground">{d.name}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      <div>{d.email}</div>
                      <div>{d.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-block bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                        <Droplet className="w-3 h-3 inline mr-1" />
                        {d.bloodType}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-foreground">{d.donationCount}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{d.lastDonation}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(d.status)}`}>
                        {d.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedDonor(d.id);
                          setShowModal(true);
                        }}
                        className="p-2 hover:bg-gray-100 rounded transition"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 text-primary" />
                      </button>
                      <button
                        onClick={() => openModal(d)}
                        className="p-2 hover:bg-gray-100 rounded transition"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4 text-blue-600" />
                      </button>
                      <button
                        onClick={() => deleteDonor(d.id)}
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

        {filteredDonors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No donors found matching your filters.</p>
          </div>
        )}

        {/* Donor Details Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
              {selectedDonor && !isEditing ? (
                // View Mode
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <h2 className="text-2xl font-bold text-foreground">{donor?.name}</h2>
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
                          <p className="font-medium text-foreground">{donor?.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Phone</p>
                          <p className="font-medium text-foreground">{donor?.phone}</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Blood Type</p>
                        <span className="inline-block bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                          {donor?.bloodType}
                        </span>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Age</p>
                        <p className="font-medium text-foreground">{donor?.age} years</p>
                      </div>
                      <div className="col-span-2 flex items-center gap-3">
                        <Droplet className="w-5 h-5 text-red-600" />
                        <div>
                          <p className="text-xs text-muted-foreground">Total Donations</p>
                          <p className="font-bold text-lg text-foreground">{donor?.donationCount}</p>
                        </div>
                      </div>
                      <div className="col-span-2 flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Last Donation</p>
                          <p className="font-medium text-foreground">{donor?.lastDonation}</p>
                        </div>
                      </div>
                      <div className="col-span-2 flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="text-xs text-muted-foreground">Eligible for Donation</p>
                          <p className="font-medium text-foreground">{donor?.nextEligible}</p>
                        </div>
                      </div>
                      <div className="col-span-2">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeColor(donor?.status || '')}`}>
                          Status: {donor?.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <Button
                      onClick={() => openModal(donor)}
                      className="bg-primary hover:bg-primary/90 gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit Donor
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
                    {isEditing ? 'Edit Donor' : 'Add New Donor'}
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
                      onChange={(e) => setFormData({ ...formData, bloodType: e.target.value as BloodType })}
                      className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      {(['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'] as BloodType[]).map((type) => (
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
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                      className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                      <option value="Pending">Pending</option>
                    </select>
                  </div>

                  <div className="flex gap-3">
                    <Button type="submit" className="bg-primary hover:bg-primary/90">
                      {isEditing ? 'Update Donor' : 'Add Donor'}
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

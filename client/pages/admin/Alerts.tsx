import { MainLayout } from '@/components/layout/MainLayout';
import { useData, BloodType } from '@/contexts/data';
import { useAuth } from '@/contexts/auth';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle, Plus, Trash2, Eye, Edit2, Clock, Droplet, Hospital, CheckCircle, X } from 'lucide-react';

type Urgency = 'Low' | 'Medium' | 'High' | 'Critical';

export default function AdminAlerts() {
  const { isAuthenticated, user } = useAuth();
  const { alerts, addAlert, updateAlert, deleteAlert, donors } = useData();
  const navigate = useNavigate();
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'All' | 'Active' | 'Fulfilled' | 'Cancelled'>('All');
  const [filterUrgency, setFilterUrgency] = useState<'All' | Urgency>('All');
  const [showNotificationPreview, setShowNotificationPreview] = useState(false);
  const [formData, setFormData] = useState({
    bloodType: 'O+' as BloodType,
    unitsNeeded: 5,
    hospital: '',
    reason: '',
    urgency: 'High' as Urgency,
  });

  if (!isAuthenticated || user?.role !== 'admin') {
    navigate('/login');
    return null;
  }

  const filteredAlerts = alerts.filter(
    (alert) =>
      (filterStatus === 'All' || alert.status === filterStatus) &&
      (filterUrgency === 'All' || alert.urgency === filterUrgency)
  );

  const openModal = (alert = null) => {
    if (alert) {
      setFormData({
        bloodType: alert.bloodType,
        unitsNeeded: alert.unitsNeeded,
        hospital: alert.hospital,
        reason: alert.reason,
        urgency: alert.urgency,
      });
      setSelectedAlert(alert.id);
      setIsEditing(true);
    } else {
      setFormData({
        bloodType: 'O+',
        unitsNeeded: 5,
        hospital: '',
        reason: '',
        urgency: 'High',
      });
      setSelectedAlert(null);
      setIsEditing(false);
    }
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing && selectedAlert) {
      updateAlert(selectedAlert, formData);
    } else {
      addAlert({
        ...formData,
        createdAt: new Date().toISOString().split('T')[0],
        status: 'Active',
      });
    }
    setShowModal(false);
  };

  const alert = selectedAlert ? alerts.find(a => a.id === selectedAlert) : null;

  const getUrgencyColor = (urgency: Urgency) => {
    switch (urgency) {
      case 'Critical':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'High':
        return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Low':
        return 'bg-green-100 text-green-700 border-green-300';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return <AlertCircle className="w-5 h-5 text-orange-600" />;
      case 'Fulfilled':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'Cancelled':
        return <X className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getEligibleDonors = (bloodType: BloodType) => {
    return donors.filter(d => d.bloodType === bloodType && d.status === 'Active');
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Blood Required Alerts</h1>
            <p className="text-muted-foreground">Manage urgent blood requirement notifications and donor outreach</p>
          </div>
          <Button
            onClick={() => openModal()}
            className="bg-red-600 hover:bg-red-700 gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Alert
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg border border-border p-4">
            <p className="text-sm text-muted-foreground mb-1">Total Alerts</p>
            <p className="text-3xl font-bold text-foreground">{alerts.length}</p>
          </div>
          <div className="bg-white rounded-lg border border-border p-4">
            <p className="text-sm text-muted-foreground mb-1">Active</p>
            <p className="text-3xl font-bold text-orange-600">{alerts.filter(a => a.status === 'Active').length}</p>
          </div>
          <div className="bg-white rounded-lg border border-border p-4">
            <p className="text-sm text-muted-foreground mb-1">Fulfilled</p>
            <p className="text-3xl font-bold text-green-600">{alerts.filter(a => a.status === 'Fulfilled').length}</p>
          </div>
          <div className="bg-white rounded-lg border border-border p-4">
            <p className="text-sm text-muted-foreground mb-1">Critical</p>
            <p className="text-3xl font-bold text-red-600">{alerts.filter(a => a.urgency === 'Critical').length}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Fulfilled">Fulfilled</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          <select
            value={filterUrgency}
            onChange={(e) => setFilterUrgency(e.target.value as any)}
            className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="All">All Urgency</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        {/* Alerts List */}
        <div className="space-y-4">
          {filteredAlerts.map((a) => (
            <div key={a.id} className="bg-white rounded-lg border border-border p-6 hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  {getStatusIcon(a.status)}
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-foreground">{a.bloodType} Blood Needed</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getUrgencyColor(a.urgency)}`}>
                        {a.urgency}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        a.status === 'Active' ? 'bg-blue-100 text-blue-700' :
                        a.status === 'Fulfilled' ? 'bg-green-100 text-green-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {a.status}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{a.reason}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 bg-gray-50 rounded-lg p-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Units Needed</p>
                  <p className="text-2xl font-bold text-primary">{a.unitsNeeded}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Hospital className="w-4 h-4 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Hospital</p>
                    <p className="text-sm font-semibold text-foreground">{a.hospital}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Created</p>
                    <p className="text-sm font-semibold text-foreground">{a.createdAt}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Droplet className="w-4 h-4 text-red-600" />
                  <div>
                    <p className="text-xs text-muted-foreground">Eligible Donors</p>
                    <p className="text-sm font-semibold text-foreground">{getEligibleDonors(a.bloodType).length}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedAlert(a.id);
                    setShowNotificationPreview(true);
                  }}
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium text-sm"
                >
                  Send Notification
                </button>
                <button
                  onClick={() => {
                    setSelectedAlert(a.id);
                    setShowModal(true);
                  }}
                  className="p-2 hover:bg-gray-100 rounded transition"
                  title="View Details"
                >
                  <Eye className="w-4 h-4 text-primary" />
                </button>
                <button
                  onClick={() => openModal(a)}
                  className="p-2 hover:bg-gray-100 rounded transition"
                  title="Edit"
                >
                  <Edit2 className="w-4 h-4 text-blue-600" />
                </button>
                <button
                  onClick={() => deleteAlert(a.id)}
                  className="p-2 hover:bg-gray-100 rounded transition"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredAlerts.length === 0 && (
          <div className="text-center py-12">
            <AlertCircle className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">No alerts found matching your filters.</p>
          </div>
        )}

        {/* Alert Details Modal */}
        {showModal && selectedAlert && !showNotificationPreview && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
              {!isEditing ? (
                // View Mode
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <h2 className="text-2xl font-bold text-foreground">{alert?.bloodType} Blood Alert</h2>
                    <button
                      onClick={() => setShowModal(false)}
                      className="text-muted-foreground hover:text-foreground text-2xl"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Hospital</p>
                      <p className="text-lg font-semibold text-foreground">{alert?.hospital}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Reason</p>
                      <p className="text-foreground">{alert?.reason}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Units Needed</p>
                        <p className="text-2xl font-bold text-primary">{alert?.unitsNeeded}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Urgency</p>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getUrgencyColor(alert?.urgency || 'Low')}`}>
                          {alert?.urgency}
                        </span>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Status</p>
                        <p className="font-semibold text-foreground">{alert?.status}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Created</p>
                        <p className="font-semibold text-foreground">{alert?.createdAt}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <Button
                      onClick={() => openModal(alert)}
                      className="bg-primary hover:bg-primary/90 gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit Alert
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
                // Edit Mode
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <h2 className="text-2xl font-bold text-foreground mb-4">Edit Alert</h2>

                  <div className="space-y-4">
                    <select
                      value={formData.bloodType}
                      onChange={(e) => setFormData({ ...formData, bloodType: e.target.value as BloodType })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      {(['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'] as BloodType[]).map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    <input
                      type="number"
                      placeholder="Units Needed"
                      value={formData.unitsNeeded}
                      onChange={(e) => setFormData({ ...formData, unitsNeeded: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Hospital Name"
                      value={formData.hospital}
                      onChange={(e) => setFormData({ ...formData, hospital: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                    <textarea
                      placeholder="Reason for blood requirement"
                      value={formData.reason}
                      onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                      rows={3}
                    />
                    <select
                      value={formData.urgency}
                      onChange={(e) => setFormData({ ...formData, urgency: e.target.value as Urgency })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </div>

                  <div className="flex gap-3">
                    <Button type="submit" className="bg-primary hover:bg-primary/90">
                      Update Alert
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

        {/* Create/Edit Alert Modal */}
        {showModal && !selectedAlert && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <h2 className="text-2xl font-bold text-foreground mb-4">Create New Blood Alert</h2>

                <div className="space-y-4">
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
                    <label className="block text-sm font-semibold text-foreground mb-2">Units Needed</label>
                    <input
                      type="number"
                      placeholder="e.g., 5"
                      value={formData.unitsNeeded}
                      onChange={(e) => setFormData({ ...formData, unitsNeeded: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Hospital Name</label>
                    <input
                      type="text"
                      placeholder="e.g., City Hospital"
                      value={formData.hospital}
                      onChange={(e) => setFormData({ ...formData, hospital: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Reason</label>
                    <textarea
                      placeholder="Why is blood needed? (e.g., Emergency surgery, Accident victim)"
                      value={formData.reason}
                      onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                      rows={3}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Urgency Level</label>
                    <select
                      value={formData.urgency}
                      onChange={(e) => setFormData({ ...formData, urgency: e.target.value as Urgency })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button type="submit" className="bg-red-600 hover:bg-red-700">
                    Create Alert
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
            </div>
          </div>
        )}

        {/* Notification Preview Modal */}
        {showNotificationPreview && selectedAlert && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">Notification Preview</h2>
                <p className="text-muted-foreground mb-4">
                  This notification will be sent to {getEligibleDonors(alert?.bloodType || 'O+').length} eligible donors
                </p>

                {/* Notification Preview */}
                <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 mb-6 border border-primary">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-foreground text-lg">Urgent Blood Needed!</h3>
                      <p className="text-sm text-foreground mt-1">
                        <strong>Type:</strong> {alert?.bloodType}
                      </p>
                      <p className="text-sm text-foreground">
                        <strong>Units:</strong> {alert?.unitsNeeded}
                      </p>
                      <p className="text-sm text-foreground">
                        <strong>Location:</strong> {alert?.hospital}
                      </p>
                      <p className="text-sm text-foreground mt-2">
                        {alert?.reason}
                      </p>
                      <Button className="bg-primary hover:bg-primary/90 text-white mt-3 w-full">
                        Respond to Request
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => {
                      alert && updateAlert(alert.id, { status: 'Active' });
                      setShowNotificationPreview(false);
                      setShowModal(false);
                    }}
                    className="flex-1 bg-primary hover:bg-primary/90"
                  >
                    Send to {getEligibleDonors(alert?.bloodType || 'O+').length} Donors
                  </Button>
                  <Button
                    onClick={() => setShowNotificationPreview(false)}
                    variant="outline"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

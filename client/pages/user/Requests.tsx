import { MainLayout } from '@/components/layout/MainLayout';
import { useData, BloodType } from '@/contexts/data';
import { useAuth } from '@/contexts/auth';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle, Filter, Droplet, Hospital, User, MapPin, Clock, CheckCircle } from 'lucide-react';

export default function UserRequests() {
  const { isAuthenticated, user } = useAuth();
  const { requests, updateRequest } = useData();
  const navigate = useNavigate();
  const [filterBloodType, setFilterBloodType] = useState<BloodType | 'All'>('All');
  const [filterUrgency, setFilterUrgency] = useState<'All' | 'Low' | 'Medium' | 'High' | 'Critical'>('All');
  const [filterStatus, setFilterStatus] = useState<'All' | 'Open' | 'Fulfilled' | 'Partial'>('All');
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);
  const [responseMessage, setResponseMessage] = useState('');
  const [showResponseModal, setShowResponseModal] = useState(false);

  if (!isAuthenticated || user?.role !== 'user') {
    navigate('/login');
    return null;
  }

  const filteredRequests = requests.filter(
    (request) =>
      (filterBloodType === 'All' || request.bloodType === filterBloodType) &&
      (filterUrgency === 'All' || request.urgency === filterUrgency) &&
      (filterStatus === 'All' || request.status === filterStatus)
  );

  const handleRespond = (requestId: string) => {
    setSelectedRequest(requestId);
    setResponseMessage('');
    setShowResponseModal(true);
  };

  const submitResponse = () => {
    if (selectedRequest && responseMessage.trim()) {
      updateRequest(selectedRequest, {
        status: responseMessage.toLowerCase().includes('can help') ? 'Partial' : 'Partial',
      });
      setShowResponseModal(false);
      setResponseMessage('');
      setSelectedRequest(null);
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'Critical':
        return 'bg-red-100 text-red-700 border-l-4 border-red-600';
      case 'High':
        return 'bg-orange-100 text-orange-700 border-l-4 border-orange-600';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700 border-l-4 border-yellow-600';
      case 'Low':
        return 'bg-green-100 text-green-700 border-l-4 border-green-600';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open':
        return 'text-blue-600';
      case 'Fulfilled':
        return 'text-green-600';
      case 'Partial':
        return 'text-orange-600';
      default:
        return 'text-gray-600';
    }
  };

  const bloodTypeCount = (bloodType: BloodType) => {
    return requests.filter(r => r.bloodType === bloodType && r.status === 'Open').length;
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Blood Requests</h1>
          <p className="text-muted-foreground">
            View blood donation requests near you and help save lives
          </p>
        </div>

        {/* Blood Type Quick Filter */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-foreground mb-3">Filter by Blood Type</p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2">
            <button
              onClick={() => setFilterBloodType('All')}
              className={`p-2 rounded-lg text-center transition font-medium text-sm ${
                filterBloodType === 'All'
                  ? 'bg-primary text-white'
                  : 'bg-gray-50 border border-border hover:bg-gray-100'
              }`}
            >
              <p>All</p>
              <p className="text-xs mt-1">{requests.filter(r => r.status === 'Open').length}</p>
            </button>
            {(['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'] as BloodType[]).map((type) => (
              <button
                key={type}
                onClick={() => setFilterBloodType(type)}
                className={`p-2 rounded-lg text-center transition font-medium text-sm ${
                  filterBloodType === type
                    ? 'bg-primary text-white'
                    : 'bg-gray-50 border border-border hover:bg-gray-100'
                }`}
              >
                <p className="font-bold">{type}</p>
                <p className="text-xs mt-1">{bloodTypeCount(type)}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <select
            value={filterUrgency}
            onChange={(e) => setFilterUrgency(e.target.value as any)}
            className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="All">All Urgency Levels</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="All">All Status</option>
            <option value="Open">Open</option>
            <option value="Partial">Partial Fulfillment</option>
            <option value="Fulfilled">Fulfilled</option>
          </select>

          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            More Filters
          </Button>
        </div>

        {/* Requests List */}
        {filteredRequests.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredRequests.map((request) => (
              <div key={request.id} className={`rounded-lg p-6 border-2 transition hover:shadow-lg ${getUrgencyColor(request.urgency)}`}>
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Droplet className="w-8 h-8" />
                    <div>
                      <h3 className="text-2xl font-bold">{request.bloodType}</h3>
                      <p className="text-sm opacity-75">Blood Type</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block font-bold text-lg ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                    <p className="text-xs opacity-75 mt-1">
                      {request.status === 'Open' ? 'Still Needed' : request.status === 'Partial' ? 'Partial' : 'Complete'}
                    </p>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-3 opacity-90">
                    <User className="w-4 h-4 flex-shrink-0" />
                    <span>{request.patientName}</span>
                  </div>
                  <div className="flex items-center gap-3 opacity-90">
                    <Hospital className="w-4 h-4 flex-shrink-0" />
                    <span>{request.hospital}</span>
                  </div>
                  <div className="flex items-center gap-3 opacity-90">
                    <Droplet className="w-4 h-4 flex-shrink-0" />
                    <span className="font-semibold">{request.units} units needed</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-1" />
                    <p className="text-sm opacity-90">{request.reason}</p>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-current opacity-50 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>Posted {request.createdAt}</span>
                  </div>
                </div>

                {/* Action Button */}
                {request.status === 'Open' && (
                  <Button
                    onClick={() => handleRespond(request.id)}
                    className="w-full bg-white text-foreground hover:bg-gray-50 border-2 border-current font-semibold"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    I Can Help
                  </Button>
                )}
                {request.status !== 'Open' && (
                  <Button variant="outline" className="w-full opacity-50 cursor-not-allowed">
                    {request.status === 'Fulfilled' ? 'Request Fulfilled' : 'Partially Fulfilled'}
                  </Button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Droplet className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-lg text-muted-foreground">No blood requests found matching your filters.</p>
            <p className="text-sm text-muted-foreground mt-2">
              Check back soon for new donation opportunities in your area.
            </p>
          </div>
        )}

        {/* Response Modal */}
        {showResponseModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">Respond to Request</h2>

                {selectedRequest && requests.find(r => r.id === selectedRequest) && (
                  <>
                    <div className="bg-gray-50 rounded-lg p-4 mb-6">
                      <p className="text-sm text-muted-foreground mb-2">Request Details:</p>
                      <p className="font-semibold text-foreground">
                        {requests.find(r => r.id === selectedRequest)?.bloodType} - {requests.find(r => r.id === selectedRequest)?.units} units at {requests.find(r => r.id === selectedRequest)?.hospital}
                      </p>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Your Response
                      </label>
                      <textarea
                        value={responseMessage}
                        onChange={(e) => setResponseMessage(e.target.value)}
                        placeholder="Let them know if you can help with this request (e.g., 'Yes, I can help with 1 unit' or 'I'm interested but have questions')"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                        rows={4}
                      />
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                      <p className="text-sm text-blue-700">
                        The hospital will contact you to confirm your donation and schedule an appointment.
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        onClick={submitResponse}
                        disabled={!responseMessage.trim()}
                        className="flex-1 bg-primary hover:bg-primary/90 disabled:opacity-50"
                      >
                        Submit Response
                      </Button>
                      <Button
                        onClick={() => setShowResponseModal(false)}
                        variant="outline"
                      >
                        Cancel
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

import { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';
import api from '../../api/axios';
import jsPDF from 'jspdf';
import { FaFilePdf, FaDownload } from 'react-icons/fa';

const Reports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await api.get('/admin/reports');
      setReports(response.data.data || []);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (reportId, newStatus) => {
    try {
      await api.put(`/reports/${reportId}`, { status: newStatus });
      fetchReports();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating status');
    }
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(18);
    doc.text('NutriVet - Disease Reports Summary', 14, 20);
    doc.setFontSize(12);
    doc.text('Department of Agriculture - Bureau of Animal Industry', 14, 28);
    doc.text('Bansud, Oriental Mindoro, Philippines', 14, 34);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 40);
    
    // Table
    let y = 50;
    doc.setFontSize(10);
    
    // Headers
    doc.setFont(undefined, 'bold');
    doc.text('ID', 14, y);
    doc.text('Disease', 30, y);
    doc.text('User', 80, y);
    doc.text('Animal', 120, y);
    doc.text('Status', 160, y);
    doc.text('Date', 180, y);
    
    y += 5;
    doc.setFont(undefined, 'normal');
    
    const filteredReports = statusFilter === 'all' 
      ? reports 
      : reports.filter(r => r.status === statusFilter);
    
    filteredReports.slice(0, 20).forEach((report, index) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      
      doc.text(String(report.id), 14, y);
      doc.text(report.disease_name?.substring(0, 15) || 'N/A', 30, y);
      doc.text(report.user?.name?.substring(0, 15) || 'N/A', 80, y);
      doc.text(report.animal?.name?.substring(0, 10) || 'N/A', 120, y);
      doc.text(report.status || 'N/A', 160, y);
      doc.text(new Date(report.created_at).toLocaleDateString(), 180, y);
      y += 5;
    });
    
    doc.save(`nutrivet-reports-${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const exportToCSV = () => {
    const filteredReports = statusFilter === 'all' 
      ? reports 
      : reports.filter(r => r.status === statusFilter);
    
    const headers = ['ID', 'Disease', 'Description', 'User', 'Animal', 'Species', 'Status', 'Date', 'Location'];
    const rows = filteredReports.map(report => [
      report.id,
      report.disease_name,
      report.description,
      report.user?.name || 'N/A',
      report.animal?.name || 'N/A',
      report.animal?.species || 'N/A',
      report.status,
      new Date(report.created_at).toLocaleDateString(),
      report.latitude && report.longitude ? `${report.latitude}, ${report.longitude}` : 'N/A'
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nutrivet-reports-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const filteredReports = statusFilter === 'all' 
    ? reports 
    : reports.filter(r => r.status === statusFilter);

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Report Management</h1>
        <div className="flex space-x-3">
          <Button variant="gold" onClick={exportToPDF}>
            <FaFilePdf className="inline mr-2" /> Export PDF
          </Button>
          <Button variant="secondary" onClick={exportToCSV}>
            <FaDownload className="inline mr-2" /> Export CSV
          </Button>
        </div>
      </div>

      <Card>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Status
          </label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">All</option>
            <option value="Pending">Pending</option>
            <option value="Under Review">Under Review</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : filteredReports.length === 0 ? (
          <div className="text-center py-8 text-gray-500">No reports found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Disease
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Animal
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Species
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredReports.map((report) => (
                  <tr key={report.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      #{report.id}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {report.disease_name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {report.user?.name || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {report.animal?.name || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {report.animal?.species || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          report.status === 'Resolved'
                            ? 'bg-green-100 text-green-800'
                            : report.status === 'Under Review'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {report.status || 'Pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(report.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => {
                          setSelectedReport(report);
                          setIsModalOpen(true);
                        }}
                        className="text-primary-600 hover:text-primary-900"
                      >
                        View/Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedReport(null);
        }}
        title={`Report #${selectedReport?.id}`}
      >
        {selectedReport && (
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900">Disease:</h3>
              <p className="text-gray-700">{selectedReport.disease_name}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Description:</h3>
              <p className="text-gray-700">{selectedReport.description}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">User:</h3>
              <p className="text-gray-700">{selectedReport.user?.name}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Animal:</h3>
              <p className="text-gray-700">
                {selectedReport.animal?.name} ({selectedReport.animal?.species})
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Current Status:</h3>
              <p className="text-gray-700">{selectedReport.status || 'Pending'}</p>
            </div>
            {selectedReport.photo && (
              <div>
                <h3 className="font-semibold text-gray-900">Photo:</h3>
                <img
                  src={selectedReport.photo}
                  alt="Report photo"
                  className="max-w-full h-auto rounded-lg"
                />
              </div>
            )}
            
            <div className="border-t pt-4">
              <h3 className="font-semibold text-gray-900 mb-2">Update Status:</h3>
              <div className="flex space-x-2">
                <Button
                  variant="secondary"
                  onClick={() => handleStatusUpdate(selectedReport.id, 'Pending')}
                >
                  Pending
                </Button>
                <Button
                  variant="gold"
                  onClick={() => handleStatusUpdate(selectedReport.id, 'Under Review')}
                >
                  Under Review
                </Button>
                <Button
                  variant="primary"
                  onClick={() => handleStatusUpdate(selectedReport.id, 'Resolved')}
                >
                  Resolved
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </Layout>
  );
};

export default Reports;


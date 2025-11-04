import { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout';
import Card from '../../components/UI/Card';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../api/axios';
import { FaUsers, FaFileMedical, FaCheckCircle, FaSeedling } from 'react-icons/fa';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeReports: 0,
    resolvedReports: 0,
    feedTypes: 0,
  });
  const [chartData, setChartData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [speciesData, setSpeciesData] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, reportsRes, feedsRes] = await Promise.all([
        api.get('/admin/users'),
        api.get('/admin/reports'),
        api.get('/feeds'),
      ]);

      const users = usersRes.data.data || [];
      const reportsData = reportsRes.data.data || [];
      const feeds = feedsRes.data.data || [];

      setStats({
        totalUsers: users.length,
        activeReports: reportsData.filter((r) => r.status !== 'Resolved').length,
        resolvedReports: reportsData.filter((r) => r.status === 'Resolved').length,
        feedTypes: feeds.length,
      });

      // Prepare species distribution
      const speciesCount = {};
      reportsData.forEach((report) => {
        const species = report.animal?.species || 'Unknown';
        speciesCount[species] = (speciesCount[species] || 0) + 1;
      });
      setSpeciesData(
        Object.entries(speciesCount).map(([name, value]) => ({ name, value }))
      );

      // Prepare monthly trend
      const monthlyCount = {};
      reportsData.forEach((report) => {
        const month = new Date(report.created_at).toLocaleDateString('en-US', { month: 'short' });
        monthlyCount[month] = (monthlyCount[month] || 0) + 1;
      });
      setMonthlyData(
        Object.entries(monthlyCount).map(([month, count]) => ({ month, count }))
      );

      setReports(reportsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { icon: FaUsers, label: 'Total Users', value: stats.totalUsers, color: 'bg-blue-500' },
    { icon: FaFileMedical, label: 'Active Reports', value: stats.activeReports, color: 'bg-yellow-500' },
    { icon: FaCheckCircle, label: 'Resolved Reports', value: stats.resolvedReports, color: 'bg-green-500' },
    { icon: FaSeedling, label: 'Feed Types', value: stats.feedTypes, color: 'bg-primary-500' },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  const defaultIcon = new Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6"
      >
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {statCards.map((stat, index) => (
            <Card key={index} hover>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-4 rounded-full text-white`}>
                  <stat.icon size={24} />
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Disease Frequency by Species</h2>
            {speciesData.length > 0 ? (
              <BarChart width={500} height={300} data={speciesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#22c55e" />
              </BarChart>
            ) : (
              <div className="text-center py-8 text-gray-500">No data available</div>
            )}
          </Card>

          <Card>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Monthly Trend</h2>
            {monthlyData.length > 0 ? (
              <LineChart width={500} height={300} data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="count" stroke="#f59e0b" strokeWidth={2} />
              </LineChart>
            ) : (
              <div className="text-center py-8 text-gray-500">No data available</div>
            )}
          </Card>
        </div>

        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Reports Map - Bansud, Oriental Mindoro</h2>
          <div className="h-96 rounded-lg overflow-hidden">
            <MapContainer
              center={[12.8549, 121.4371]}
              zoom={13}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{s}/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              {reports
                .filter((r) => r.latitude && r.longitude)
                .map((report) => (
                  <Marker
                    key={report.id}
                    position={[parseFloat(report.latitude), parseFloat(report.longitude)]}
                    icon={defaultIcon}
                  >
                    <Popup>
                      <div className="p-2">
                        <h3 className="font-bold">{report.disease_name}</h3>
                        <p className="text-sm text-gray-600">
                          User: {report.user?.name || 'Unknown'}
                        </p>
                        <p className="text-sm text-gray-600">
                          Animal: {report.animal?.name || 'Unknown'}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Status: {report.status}
                        </p>
                      </div>
                    </Popup>
                  </Marker>
                ))}
            </MapContainer>
          </div>
        </Card>
      </motion.div>
    </Layout>
  );
};

export default AdminDashboard;


import { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout';
import Card from '../../components/UI/Card';
import { motion } from 'framer-motion';
import api from '../../api/axios';
import { FaCow, FaFileMedical, FaCircleCheck, FaBell } from 'react-icons/fa6'; // ✅ fixed

const Dashboard = () => {
  const [stats, setStats] = useState({
    animals: 0,
    activeReports: 0,
    resolvedReports: 0,
  });
  const [advisories, setAdvisories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [animalsRes, reportsRes, advisoriesRes] = await Promise.all([
        api.get('/animals'),
        api.get('/reports'),
        api.get('/advisories'),
      ]);

      const animals = animalsRes.data.data || [];
      const reports = reportsRes.data.data || [];
      const advisoriesData = advisoriesRes.data.data || [];

      setStats({
        animals: animals.length,
        activeReports: reports.filter((r) => r.status !== 'Resolved').length,
        resolvedReports: reports.filter((r) => r.status === 'Resolved').length,
      });

      setAdvisories(advisoriesData.slice(0, 5));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { icon: FaCow, label: 'Animals', value: stats.animals, color: 'bg-blue-500' },
    { icon: FaFileMedical, label: 'Active Reports', value: stats.activeReports, color: 'bg-yellow-500' },
    { icon: FaCircleCheck, label: 'Resolved Cases', value: stats.resolvedReports, color: 'bg-green-500' },
  ];

  return (
    <Layout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

        {advisories.length > 0 && (
          <Card>
            <div className="flex items-center mb-4">
              <FaBell className="text-yellow-500 mr-2" />
              <h2 className="text-xl font-bold text-gray-900">Recent Advisories</h2>
            </div>
            <div className="space-y-3">
              {advisories.map((advisory) => (
                <div
                  key={advisory.id}
                  className="p-4 bg-primary-50 rounded-lg border-l-4 border-primary-500"
                >
                  <h3 className="font-semibold text-gray-900">{advisory.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{advisory.content}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(advisory.created_at).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </motion.div>
    </Layout>
  );
};

export default Dashboard;

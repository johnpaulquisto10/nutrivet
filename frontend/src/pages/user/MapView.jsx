import { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout';
import { useAuth } from '../../context/AuthContext';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../api/axios';

const MapView = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const { user } = useAuth();

  const fetchReports = async () => {
    try {
      // Use different endpoints based on user role
      const endpoint = user?.role === 'admin' ? '/admin/reports' : '/reports';
      const response = await api.get(endpoint);
      setReports(response.data.data || []);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const defaultIcon = new Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });

  const center = [12.8549, 121.4371]; // Bansud, Oriental Mindoro

  return (
    <Layout>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Reports Map</h1>

      <div className="bg-white rounded-lg shadow-md h-[600px] overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-full">Loading map...</div>
        ) : (
          <MapContainer
            center={center}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{s}/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            {reports.map((report) => {
              if (report.latitude && report.longitude) {
                return (
                  <Marker
                    key={report.id}
                    position={[parseFloat(report.latitude), parseFloat(report.longitude)]}
                    icon={defaultIcon}
                  >
                    <Popup>
                      <div className="p-2">
                        <h3 className="font-bold">{report.disease_name}</h3>
                        <p className="text-sm text-gray-600">{report.description}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Status: {report.status}
                        </p>
                        <p className="text-xs text-gray-500">
                          Date: {new Date(report.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </Popup>
                  </Marker>
                );
              }
              return null;
            })}
          </MapContainer>
        )}
      </div>
    </Layout>
  );
};

export default MapView;


import { useState, useEffect } from 'react';
import Layout from '../../components/Layout/Layout';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../api/axios';

function LocationMarker({ setPosition }) {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
}

const Report = () => {
  const [animals, setAnimals] = useState([]);
  const [formData, setFormData] = useState({
    animal_id: '',
    disease_name: '',
    description: '',
    latitude: '',
    longitude: '',
    photo: null,
  });
  const [mapPosition, setMapPosition] = useState([12.8549, 121.4371]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchAnimals();
  }, []);

  const fetchAnimals = async () => {
    try {
      const response = await api.get('/animals');
      setAnimals(response.data.data || []);
    } catch (error) {
      console.error('Error fetching animals:', error);
    }
  };

  const handleMapClick = (lat, lng) => {
    setMapPosition([lat, lng]);
    setFormData({ ...formData, latitude: lat, longitude: lng });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, photo: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = new FormData();
      submitData.append('animal_id', formData.animal_id);
      submitData.append('disease_name', formData.disease_name);
      submitData.append('description', formData.description);
      submitData.append('latitude', formData.latitude || mapPosition[0]);
      submitData.append('longitude', formData.longitude || mapPosition[1]);
      if (formData.photo) {
        submitData.append('photo', formData.photo);
      }

      await api.post('/reports', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSubmitted(true);
      setFormData({
        animal_id: '',
        disease_name: '',
        description: '',
        latitude: '',
        longitude: '',
        photo: null,
      });
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error('Error submitting report:', error);
      alert('Error submitting report');
    }
  };

  const defaultIcon = new Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });

  return (
    <Layout>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Disease Report</h1>

      {submitted && (
        <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          Report submitted successfully!
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Report Form</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Animal
              </label>
              <select
                value={formData.animal_id}
                onChange={(e) => setFormData({ ...formData, animal_id: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              >
                <option value="">Select an animal</option>
                {animals.map((animal) => (
                  <option key={animal.id} value={animal.id}>
                    {animal.name} ({animal.species})
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Disease Name"
              value={formData.disease_name}
              onChange={(e) => setFormData({ ...formData, disease_name: e.target.value })}
              required
              placeholder="Enter disease name"
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                rows={4}
                required
                placeholder="Describe the symptoms and condition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Photo (optional)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                type="number"
                step="0.000001"
                label="Latitude"
                value={formData.latitude || mapPosition[0]}
                onChange={(e) => {
                  const lat = parseFloat(e.target.value);
                  setFormData({ ...formData, latitude: e.target.value });
                  if (!isNaN(lat)) setMapPosition([lat, mapPosition[1]]);
                }}
              />
              <Input
                type="number"
                step="0.000001"
                label="Longitude"
                value={formData.longitude || mapPosition[1]}
                onChange={(e) => {
                  const lng = parseFloat(e.target.value);
                  setFormData({ ...formData, longitude: e.target.value });
                  if (!isNaN(lng)) setMapPosition([mapPosition[0], lng]);
                }}
              />
            </div>

            <Button type="submit" className="w-full">Submit Report</Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Select Location</h2>
          <p className="text-sm text-gray-600 mb-4">
            Click on the map to set the location of your farm
          </p>
          <div className="h-96 rounded-lg overflow-hidden">
            <MapContainer
              center={mapPosition}
              zoom={13}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{s}/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              <Marker position={mapPosition} icon={defaultIcon} />
              <LocationMarker setPosition={handleMapClick} />
            </MapContainer>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Report;


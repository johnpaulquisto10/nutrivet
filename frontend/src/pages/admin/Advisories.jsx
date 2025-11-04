import { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';
import Input from '../../components/UI/Input';
import api from '../../api/axios';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

const Advisories = () => {
  const [advisories, setAdvisories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAdvisory, setEditingAdvisory] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'general',
  });

  useEffect(() => {
    fetchAdvisories();
  }, []);

  const fetchAdvisories = async () => {
    try {
      const response = await api.get('/advisories');
      setAdvisories(response.data.data || []);
    } catch (error) {
      console.error('Error fetching advisories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingAdvisory) {
        await api.put(`/advisories/${editingAdvisory.id}`, formData);
      } else {
        await api.post('/advisories', formData);
      }
      setIsModalOpen(false);
      setEditingAdvisory(null);
      setFormData({ title: '', content: '', type: 'general' });
      fetchAdvisories();
    } catch (error) {
      console.error('Error saving advisory:', error);
      alert('Error saving advisory');
    }
  };

  const handleEdit = (advisory) => {
    setEditingAdvisory(advisory);
    setFormData({
      title: advisory.title,
      content: advisory.content,
      type: advisory.type || 'general',
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this advisory?')) {
      try {
        await api.delete(`/advisories/${id}`);
        fetchAdvisories();
      } catch (error) {
        console.error('Error deleting advisory:', error);
        alert('Error deleting advisory');
      }
    }
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Advisories Management</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <FaPlus className="inline mr-2" /> Add Advisory
        </Button>
      </div>

      <Card>
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : advisories.length === 0 ? (
          <div className="text-center py-8 text-gray-500">No advisories posted</div>
        ) : (
          <div className="space-y-4">
            {advisories.map((advisory) => (
              <div
                key={advisory.id}
                className="p-4 bg-primary-50 rounded-lg border-l-4 border-primary-500"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold text-gray-900">{advisory.title}</h3>
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          advisory.type === 'subsidy'
                            ? 'bg-gold-100 text-gold-800'
                            : advisory.type === 'alert'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {advisory.type}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{advisory.content}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      Posted: {new Date(advisory.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => handleEdit(advisory)}
                      className="text-primary-600 hover:text-primary-900"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(advisory.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingAdvisory(null);
          setFormData({ title: '', content: '', type: 'general' });
        }}
        title={editingAdvisory ? 'Edit Advisory' : 'Add Advisory'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
            placeholder="Enter advisory title"
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="general">General</option>
              <option value="subsidy">Subsidy</option>
              <option value="alert">Alert</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Content
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              rows={6}
              required
              placeholder="Enter advisory content"
            />
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setIsModalOpen(false);
                setEditingAdvisory(null);
                setFormData({ title: '', content: '', type: 'general' });
              }}
            >
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </Modal>
    </Layout>
  );
};

export default Advisories;


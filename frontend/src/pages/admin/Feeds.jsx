import { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';
import Input from '../../components/UI/Input';
import api from '../../api/axios';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

const Feeds = () => {
  const [feeds, setFeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFeed, setEditingFeed] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    protein: '',
    fat: '',
    fiber: '',
    moisture: '',
    description: '',
  });

  useEffect(() => {
    fetchFeeds();
  }, []);

  const fetchFeeds = async () => {
    try {
      const response = await api.get('/feeds');
      setFeeds(response.data.data || []);
    } catch (error) {
      console.error('Error fetching feeds:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingFeed) {
        await api.put(`/feeds/${editingFeed.id}`, formData);
      } else {
        await api.post('/feeds', formData);
      }
      setIsModalOpen(false);
      setEditingFeed(null);
      setFormData({
        name: '',
        type: '',
        protein: '',
        fat: '',
        fiber: '',
        moisture: '',
        description: '',
      });
      fetchFeeds();
    } catch (error) {
      console.error('Error saving feed:', error);
      alert('Error saving feed');
    }
  };

  const handleEdit = (feed) => {
    setEditingFeed(feed);
    setFormData({
      name: feed.name,
      type: feed.type,
      protein: feed.protein || '',
      fat: feed.fat || '',
      fiber: feed.fiber || '',
      moisture: feed.moisture || '',
      description: feed.description || '',
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this feed?')) {
      try {
        await api.delete(`/feeds/${id}`);
        fetchFeeds();
      } catch (error) {
        console.error('Error deleting feed:', error);
        alert('Error deleting feed');
      }
    }
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Feeds Management</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <FaPlus className="inline mr-2" /> Add Feed
        </Button>
      </div>

      <Card>
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : feeds.length === 0 ? (
          <div className="text-center py-8 text-gray-500">No feeds registered</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Protein (%)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fat (%)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fiber (%)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Moisture (%)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {feeds.map((feed) => (
                  <tr key={feed.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {feed.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {feed.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {feed.protein || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {feed.fat || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {feed.fiber || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {feed.moisture || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <button
                        onClick={() => handleEdit(feed)}
                        className="text-primary-600 hover:text-primary-900"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(feed.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <FaTrash />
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
          setEditingFeed(null);
          setFormData({
            name: '',
            type: '',
            protein: '',
            fat: '',
            fiber: '',
            moisture: '',
            description: '',
          });
        }}
        title={editingFeed ? 'Edit Feed' : 'Add Feed'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Feed Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />

          <Input
            label="Feed Type"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            required
            placeholder="e.g., Concentrate, Roughage, Supplement"
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              type="number"
              step="0.1"
              label="Protein (%)"
              value={formData.protein}
              onChange={(e) => setFormData({ ...formData, protein: e.target.value })}
            />
            <Input
              type="number"
              step="0.1"
              label="Fat (%)"
              value={formData.fat}
              onChange={(e) => setFormData({ ...formData, fat: e.target.value })}
            />
            <Input
              type="number"
              step="0.1"
              label="Fiber (%)"
              value={formData.fiber}
              onChange={(e) => setFormData({ ...formData, fiber: e.target.value })}
            />
            <Input
              type="number"
              step="0.1"
              label="Moisture (%)"
              value={formData.moisture}
              onChange={(e) => setFormData({ ...formData, moisture: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              rows={3}
              placeholder="Additional information about the feed"
            />
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setIsModalOpen(false);
                setEditingFeed(null);
                setFormData({
                  name: '',
                  type: '',
                  protein: '',
                  fat: '',
                  fiber: '',
                  moisture: '',
                  description: '',
                });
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

export default Feeds;


import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from 'lucide-react';

const JournalDetailPage = () => {
  const [journal, setJournal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const { id } = useParams();

  useEffect(() => {
    const fetchJournal = async () => {
      try {
        const res = await api.get(`/journal/${id}`);
        setJournal(res.data);
      } catch (error) {
        console.log('Error in fetching Journal: ', error);
        toast.error('Failed to fetch the Journal.');
      } finally {
        setLoading(false);
      }
    };

    fetchJournal();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this Journal?'))
      return;

    try {
      await api.delete(`/journal/${id}`);
      toast.success('Journal deleted.');
      navigate('/');
    } catch (error) {
      console.log('Error deleting the Journal: ', error);
      toast.error('Failed to delete Journal');
    }
  };

  const handleSave = async () => {
    if (!journal.journalDate.trim() || !journal.experience.trim()) {
      toast.error('Please add Journal Date or Experience');
      return;
    }

    setSaving(true);

    try {
      await api.put(`/journal/${id}`);
      toast.success('Journal updated successfully');
      navigate('/');
    } catch (error) {
      console.log('Error saving the Journal: ', error);
      toast.error('Failed to update Journal');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className='loading-container'>
        <LoaderIcon className='loading-spinner' />
      </div>
    );
  }

  return (
    <div className='detail-page'>
      <div className='detail-container'>
        <div className='detail-wrapper'>
          <div className='detail-header'>
            <Link to='/' className='detail-btn detail-btn-ghost'>
              <ArrowLeftIcon className='detail-icon' />
              Back to Journal
            </Link>

            <button
              onClick={handleDelete}
              className='detail-btn detail-btn-danger-outline'
            >
              <Trash2Icon className='detail-icon' />
              Delete Journal
            </button>
          </div>

          <div className='detail-card'>
            <div className='detail-card-body'>
              <div className='detail-form-group'>
                <label className='detail-label'>
                  <span className='detail-label-text'>Journal Date</span>
                </label>
                <input
                  type='text'
                  placeholder='Journal Date'
                  className='detail-input'
                  value={journal.journalDate}
                  onChange={(e) =>
                    setJournal({ ...journal, journalDate: e.target.value })
                  }
                />
              </div>

              <div className='detail-form-group'>
                <label className='detail-label'>
                  <span className='detail-label-text'>Experience</span>
                </label>
                <textarea
                  placeholder='Write your journal here...'
                  className='detail-textarea'
                  value={journal.experience}
                  onChange={(e) =>
                    setJournal({ ...journal, experience: e.target.value })
                  }
                />
              </div>

              <div className='detail-actions'>
                <button
                  className='detail-btn detail-btn-primary'
                  disabled={saving}
                  onClick={handleSave}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JournalDetailPage;

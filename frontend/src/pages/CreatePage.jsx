import { ArrowLeftIcon } from 'lucide-react';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import api from '../lib/axios';

const CreatePage = () => {
  const [journalDate, setJournalDate] = useState('');
  const [experience, setExperience] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!journalDate.trim() || !experience.trim()) {
      toast.error('All fields are required!');
      return;
    }

    setLoading(true);

    try {
      await api.post('/journal', {
        journalDate,
        experience,
      });
      toast.success('Journal created successfully!');
      navigate('/');
    } catch (error) {
      console.log('Error in creating journal: ', error);
      if (error.response.status === 429) {
        toast.error('Slow down. You are creating notes repeatedly.', {
          duration: 4000,
          icon: '💀',
        });
      } else {
        toast.error('Failed to create journal.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='create-page'>
      <div className='create-container'>
        <div className='create-wrapper'>
          <Link to={'/'} className='create-back-btn'>
            <ArrowLeftIcon className='create-icon' />
            Back to Journal
          </Link>

          <div className='create-card'>
            <div className='create-card-body'>
              <h2 className='create-card-date'>Create New Journal</h2>

              <form onSubmit={handleSubmit}>
                <div className='create-form-control'>
                  <label className='create-label'>Journal Date</label>

                  <input
                    type='text'
                    placeholder='Journal Date'
                    className='create-input'
                    value={journalDate}
                    onChange={(e) => setJournalDate(e.target.value)}
                  />
                </div>

                <div className='create-form-control'>
                  <label className='create-label'>Experience</label>

                  <textarea
                    placeholder='Write your experience here...'
                    className='create-textarea'
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                  />
                </div>

                <div className='create-card-actions'>
                  <button
                    type='submit'
                    className='create-btn'
                    disabled={loading}
                  >
                    {loading ? 'Creating...' : 'Create Journal'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;

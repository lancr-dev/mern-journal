import '../index.css';
import Navbar from '../components/Navbar';
import { useEffect, useState } from 'react';
import RateLimitedUI from '../components/RateLimitedUI';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import JournalCard from '../components/JournalCard';
import JournalNotFound from '../components/JournalNotFound';

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJournals = async () => {
      try {
        const res = await api.get('/journal');
        console.log(res.data);
        setJournals(res.data);
        setIsRateLimited(false);
      } catch (error) {
        console.log('Error fetching journal');
        if (error.response?.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error('Failed to load journal.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchJournals();
  }, []);

  return (
    <div className='home-page'>
      <Navbar />

      {isRateLimited && <RateLimitedUI />}

      <div className='page-container'>
        {loading && <div className='loading-journal'>Loading journal...</div>}

        {journals.length === 0 && !isRateLimited && <JournalNotFound />}

        {journals.length > 0 && !isRateLimited && (
          <div className='journals-grid'>
            {journals.map((journal) => (
              <JournalCard
                key={journal._id}
                journal={journal}
                setJournals={setJournals}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;

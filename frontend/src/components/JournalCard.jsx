import { PenSquareIcon, Trash2Icon } from 'lucide-react';
import { Link } from 'react-router';
import { formatDate } from '../lib/utils';
import '../index.css';
import api from '../lib/axios';
import toast from 'react-hot-toast';

const JournalCard = ({ journal, setJournals }) => {
  const handleDelete = async (e, id) => {
    e.preventDefault();
    if (!window.confirm('Are you sure you want to delete this Journal?'))
      return;

    try {
      await api.delete(`/journal/${id}`);
      setJournals((prev) => prev.filter((journal) => journal._id !== id)); //updates the page immediately after deleting
      toast.success('Journal deleted succesfully.');
    } catch (error) {
      console.log('Error in delete functionality: ', error);
      toast.error('Failed to delete note');
    }
  };
  return (
    <Link to={`/journal/${journal._id}`} className='journal'>
      <div className='card-body'>
        <h3 className='card-date'>{journal.journalDate}</h3>
        <p className='card-content'>{journal.experience}</p>
        <div className='card-footer'>
          <span className='journal-created'>@DayScribe</span>
          <div className='card-icons'>
            <PenSquareIcon className='pen-icon' />
            <button
              className='trash-btn'
              onClick={(e) => handleDelete(e, journal._id)}
            >
              <Trash2Icon className='trash-icon' />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default JournalCard;

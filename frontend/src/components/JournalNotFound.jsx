import { NotebookIcon } from 'lucide-react';
import { Link } from 'react-router';
import '../index.css';

const JournalNotFound = () => {
  return (
    <div className='notfound-container'>
      <div className='notfound-icon-wrapper'>
        <NotebookIcon className='notfound-icon' />
      </div>

      <h3 className='notfound-title'>No Journal Yet</h3>

      <p className='notfound-text'>
        Ready to reflect on your day? Create your first journal entry and begin
        your journey.
      </p>

      <Link to='/create' className='notfound-btn'>
        Create Your Journal
      </Link>
    </div>
  );
};

export default JournalNotFound;

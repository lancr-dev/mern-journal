import { Link } from 'react-router';
import { PlusIcon } from 'lucide-react';
import '../index.css';

const Navbar = () => {
  return (
    <header className='header'>
      <div className='header-child'>
        <div className='navbar-container'>
          <h1>DayScribe</h1>
          <div>
            <Link className='create-button' to={'/create'}>
              <PlusIcon className='plus-icon' />
              <span>New Journal</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

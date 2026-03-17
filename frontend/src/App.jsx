import { Route, Routes } from 'react-router';
import HomePage from './pages/HomePage';
import CreatePage from './pages/CreatePage';
import JournalDetailPage from './pages/JournalDetailPage';
import toast from 'react-hot-toast';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/create' element={<CreatePage />} />
        <Route path='/journal/:id' element={<JournalDetailPage />} />
      </Routes>
    </div>
  );
};

export default App;

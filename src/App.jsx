import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MenuPage from './pages/MenuPage';
import menuData from './data/menu.json';
import './index.css';

function App() {
  const defaultRestaurantId = menuData.restaurants[0]?.id || 'not-found';

  return (
    <Router>
      <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-amber-100 selection:text-amber-900">
        <Routes>
          <Route path="/:id" element={<MenuPage />} />
          <Route path="/" element={<Navigate to={`/${defaultRestaurantId}`} replace />} />
          <Route path="*" element={<MenuPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
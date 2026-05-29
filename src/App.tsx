import { Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/home';
import { HomeVariation } from './pages/HomeVariation';
import { TestPage } from './pages/test';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/home-variation" element={<HomeVariation />} />
      <Route path="/test" element={<TestPage />} />
    </Routes>
  );
}

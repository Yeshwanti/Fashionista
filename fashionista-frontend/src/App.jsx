import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LuxuryLogin from './components/auth/LuxuryLogin';
import LuxuryRegister from './components/auth/LuxuryRegister';
import LuxuryNav from './components/common/LuxuryNav';
import WardrobeList from './components/wardrobe/WardrobeList';
import AddClothing from './components/wardrobe/AddClothing';
import Recommendations from './components/outfits/Recommendations';
import OutfitHistory from './components/outfits/OutfitHistory';
import LuxuryDashboard from './components/analytics/LuxuryDashboard';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" />;
  }
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LuxuryLogin />} />
          <Route path="/register" element={<LuxuryRegister />} />

          <Route path="/" element={
            <ProtectedRoute>
              <>
                <WardrobeList />
                <LuxuryNav />
              </>
            </ProtectedRoute>
          } />

          <Route path="/add" element={
            <ProtectedRoute>
              <>
                <AddClothing />
                <LuxuryNav />
              </>
            </ProtectedRoute>
          } />

          <Route path="/recommendations" element={
            <ProtectedRoute>
              <>
                <Recommendations />
                <LuxuryNav />
              </>
            </ProtectedRoute>
          } />

          <Route path="/outfits" element={
            <ProtectedRoute>
              <>
                <OutfitHistory />
                <LuxuryNav />
              </>
            </ProtectedRoute>
          } />

          <Route path="/dashboard" element={
            <ProtectedRoute>
              <>
                <LuxuryDashboard />
                <LuxuryNav />
              </>
            </ProtectedRoute>
          } />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
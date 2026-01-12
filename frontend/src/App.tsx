import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { Layout } from '@/components/common/Layout';

import { DiscoveryPage } from '@/features/discovery/DiscoveryPage';
import { ItineraryBoard } from '@/features/itinerary/components/ItineraryBoard';

// Placeholder Pages
const Dashboard = () => <div className="p-8"><h1 className="text-3xl font-bold mb-4">Dashboard</h1><p>Welcome to TripCraft</p></div>;
const Trips = () => <div className="p-8"><h1 className="text-3xl font-bold mb-4">My Trips</h1><p>Manage your itineraries here.</p></div>;
const Analytics = () => <div className="p-8"><h1 className="text-3xl font-bold mb-4">Analytics</h1><p>Track your travel stats.</p></div>;
const Login = () => <div className="p-8 flex items-center justify-center h-screen">Login Page Placeholder</div>;

function App() {
  // TODO: Add Auth check
  const isAuthenticated = true;

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/trips" element={<Trips />} />
            <Route path="/trips/:tripId" element={<ItineraryBoard />} />
            <Route path="/discovery" element={<DiscoveryPage />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;

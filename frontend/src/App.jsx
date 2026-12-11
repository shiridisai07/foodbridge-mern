import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import DonorDashboard from './pages/DonorDashboard';
import AddDonation from './pages/AddDonation';
import MyDonations from './pages/MyDonations';
import AvailableFood from './pages/AvailableFood';
import DonationDetails from './pages/DonationDetails';
import ReceiverDashboard from './pages/ReceiverDashboard';
import MyRequests from './pages/MyRequests';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-layout">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/available-food" element={<AvailableFood />} />
              <Route path="/donations/:id" element={<DonationDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/donor-dashboard"
                element={
                  <ProtectedRoute allowedRoles={['donor']}>
                    <DonorDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/add-donation"
                element={
                  <ProtectedRoute allowedRoles={['donor']}>
                    <AddDonation />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-donations"
                element={
                  <ProtectedRoute allowedRoles={['donor']}>
                    <MyDonations />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/receiver-dashboard"
                element={
                  <ProtectedRoute allowedRoles={['receiver']}>
                    <ReceiverDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-requests"
                element={
                  <ProtectedRoute allowedRoles={['receiver']}>
                    <MyRequests />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin-dashboard"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Home } from './components/Home';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { NewsPage } from './components/NewsPage';
import { TermsOfService, PrivacyPolicy } from './components/PolicyPages';
import './components/PortalFrame.css';
import './App.css';

/**
 * Main App Component
 * Configures routing and authentication provider
 */
function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <div className="app-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import IPOListPage from './pages/IPOListPage';
import IPODetailsPage from './pages/IPODetailsPage';
import Toast from './components/ui/Toast';
import Header from './components/ui/Header';

const App = () => {
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const addToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
  };

  return (
    <div className="font-sans antialiased text-gray-900 selection:bg-indigo-100 selection:text-indigo-900">
      <BrowserRouter>
          <Header/>
        <Routes>
          <Route path="/" element={<IPOListPage />} />
          <Route 
            path="/ipo/:id" 
            element={<IPODetailsPage showToast={addToast} />} 
          />
        </Routes>
      </BrowserRouter>

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
};

export default App;
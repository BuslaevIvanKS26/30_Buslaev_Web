import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProductList from './components/ProductList';
import CatFacts from './components/CatFacts';
import Advice from './components/Advice';
import { useAppStore } from './store';

const App: React.FC = () => {
  const fetchInitialData = useAppStore(state => state.fetchInitialData);

  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/cats" element={<CatFacts />} />
          <Route path="/advice" element={<Advice />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
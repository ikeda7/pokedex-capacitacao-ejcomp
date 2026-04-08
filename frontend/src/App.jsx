import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SidebarProvider } from './context/SidebarContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Pokedex from './pages/Pokedex';
import Search from './pages/Search';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <SidebarProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pokedex" element={<Pokedex />} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </Layout>
      </SidebarProvider>
    </BrowserRouter>
  );
}

export default App;

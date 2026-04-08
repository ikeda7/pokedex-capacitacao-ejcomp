import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import './Layout.css';

export default function Layout({ children }) {
  return (
    <div className="layout">
      <Header />
      <Sidebar />
      <main className="layout-main">{children}</main>
      <Footer />
    </div>
  );
}

import Navbar from './Navbar';
import Footer from './Footer';
import Chatbot from '../ui/Chatbot';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-navy flex flex-col">
      <Navbar />
      <main className="flex-1 pt-[88px]">{children}</main>
      <Footer />
      <Chatbot />
    </div>
  );
}

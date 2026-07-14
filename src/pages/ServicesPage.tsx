import Navbar from '../components/Navbar';
import Services from '../components/Services';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ScrollProgress from '../components/ScrollProgress';

export default function ServicesPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="pt-24 bg-brand-bg">
        <Services showPageButton={false} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

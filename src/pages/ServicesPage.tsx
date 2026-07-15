import Navbar from '../components/Navbar';
import Services from '../components/Services';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ScrollProgress from '../components/ScrollProgress';
import SEO from '../components/SEO';

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Physiotherapy Services in Lahore"
        description="Explore physiotherapy and rehabilitation services in Lahore for back pain, neck pain, frozen shoulder, sports injury rehab, stroke rehab and women’s health at NeuraSpine."
        keywords="physiotherapy services Lahore, back pain treatment Lahore, frozen shoulder treatment Lahore, sports injury rehab Lahore, stroke rehabilitation Lahore"
        path="/services"
      />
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

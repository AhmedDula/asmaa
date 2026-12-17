import Navbar from "./_components/Navbar";
import Footer from "./_components/Footer";
import Lenis from "./_components/Lenis";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Lenis />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

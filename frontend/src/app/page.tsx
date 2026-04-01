import DonationBar from "@/components/DonationBar";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import UserForm from "@/components/UserForm";
import VisualAnchor from "@/components/VisualAnchor";
import WhyMatters from "@/components/WhyMatters";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection>
          <UserForm />
        </HeroSection>
        <WhyMatters />
        <VisualAnchor />
      </main>
      <Footer />
      <DonationBar />
    </>
  );
}

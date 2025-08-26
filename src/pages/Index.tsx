import { useState } from "react";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import AdminPanel from "@/components/AdminPanel";
import VerifySection from "@/components/VerifySection";
import PublicExplorer from "@/components/PublicExplorer";
import heroImage from "@/assets/certificate-hero.jpg";

const Index = () => {
  const [activeSection, setActiveSection] = useState("verify");
  const [connectedWallet, setConnectedWallet] = useState<string | null>(null);

  const handleWalletChange = (address: string | null) => {
    setConnectedWallet(address);
  };

  const renderContent = () => {
    switch (activeSection) {
      case "admin":
        return <AdminPanel />;
      case "verify":
        return <VerifySection />;
      case "explorer":
        return <PublicExplorer />;
      default:
        return <VerifySection />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onWalletChange={handleWalletChange} />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Blockchain certificate technology" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Secure Certificate
              <br />
              Verification System
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
              Issue, verify, and manage certificates on the blockchain with IPFS storage. 
              Ensuring authenticity and preventing fraud in digital credentials.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="text-lg font-semibold mb-2">Blockchain Secured</h3>
                <p className="text-primary-foreground/80">All certificates are stored on the blockchain for immutable verification</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="text-lg font-semibold mb-2">IPFS Storage</h3>
                <p className="text-primary-foreground/80">Certificate data stored on IPFS ensures decentralized access and permanence</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="text-lg font-semibold mb-2">Instant Verification</h3>
                <p className="text-primary-foreground/80">Verify certificate authenticity in seconds with our verification tools</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Navigation activeSection={activeSection} onSectionChange={setActiveSection} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
      
      <footer className="bg-muted mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2025 CertVerify - Blockchain Certificate Verification System</p>
            <p>@ Shri Abhinav</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
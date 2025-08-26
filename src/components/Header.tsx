import { Shield } from "lucide-react";
import WalletConnect from "./WalletConnect";

interface HeaderProps {
  onWalletChange?: (address: string | null) => void;
}

const Header = ({ onWalletChange }: HeaderProps) => {
  return (
    <header className="border-b bg-gradient-card shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-primary p-2 rounded-lg">
              <Shield className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">CertVerify</h1>
              <p className="text-xs text-muted-foreground">Blockchain Certificate System</p>
            </div>
          </div>
          <WalletConnect onWalletChange={onWalletChange} />
        </div>
      </div>
    </header>
  );
};

export default Header;
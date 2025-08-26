import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wallet, Copy, LogOut, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface WalletConnectProps {
  onWalletChange?: (address: string | null) => void;
}

const WalletConnect = ({ onWalletChange }: WalletConnectProps) => {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const { toast } = useToast();

  // Check if MetaMask is installed
  const isMetaMaskInstalled = () => {
    return typeof window !== 'undefined' && window.ethereum?.isMetaMask;
  };

  // Format wallet address for display
  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  // Connect to MetaMask
  const connectWallet = async () => {
    if (!isMetaMaskInstalled()) {
      toast({
        title: "MetaMask Not Found",
        description: "Please install MetaMask to connect your wallet",
        variant: "destructive",
      });
      return;
    }

    setIsConnecting(true);
    
    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });
      
      if (accounts.length > 0) {
        const address = accounts[0];
        setWalletAddress(address);
        onWalletChange?.(address);
        
        toast({
          title: "Wallet Connected",
          description: `Connected to ${formatAddress(address)}`,
        });
      }
    } catch (error: any) {
      console.error('Error connecting wallet:', error);
      toast({
        title: "Connection Failed",
        description: error.message || "Failed to connect wallet",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  // Disconnect wallet
  const disconnectWallet = () => {
    setWalletAddress(null);
    onWalletChange?.(null);
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected",
    });
  };

  // Copy address to clipboard
  const copyAddress = async () => {
    if (walletAddress) {
      try {
        await navigator.clipboard.writeText(walletAddress);
        toast({
          title: "Address Copied",
          description: "Wallet address copied to clipboard",
        });
      } catch (error) {
        toast({
          title: "Copy Failed",
          description: "Failed to copy address to clipboard",
          variant: "destructive",
        });
      }
    }
  };

  // Listen for account changes
  useEffect(() => {
    if (isMetaMaskInstalled()) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          setWalletAddress(null);
          onWalletChange?.(null);
        } else if (accounts[0] !== walletAddress) {
          setWalletAddress(accounts[0]);
          onWalletChange?.(accounts[0]);
        }
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      
      // Check if already connected
      window.ethereum.request({ method: 'eth_accounts' })
        .then((accounts: string[]) => {
          if (accounts.length > 0) {
            setWalletAddress(accounts[0]);
            onWalletChange?.(accounts[0]);
          }
        });

      return () => {
        if (window.ethereum?.removeListener) {
          window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        }
      };
    }
  }, [walletAddress, onWalletChange]);

  if (!walletAddress) {
    return (
      <div className="flex items-center space-x-2">
        {!isMetaMaskInstalled() && (
          <Badge variant="outline" className="text-warning border-warning">
            <AlertCircle className="h-3 w-3 mr-1" />
            No MetaMask
          </Badge>
        )}
        <Button 
          onClick={connectWallet} 
          disabled={isConnecting || !isMetaMaskInstalled()}
          variant="outline"
          size="sm"
        >
          <Wallet className="h-4 w-4 mr-2" />
          {isConnecting ? "Connecting..." : "Connect Wallet"}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2">
      <Badge variant="default" className="bg-success text-success-foreground">
        <div className="w-2 h-2 bg-success-foreground rounded-full mr-2 animate-pulse" />
        Connected
      </Badge>
      <div className="flex items-center bg-card border rounded-lg px-3 py-1">
        <Wallet className="h-4 w-4 mr-2 text-muted-foreground" />
        <span className="text-sm font-mono">{formatAddress(walletAddress)}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={copyAddress}
          className="ml-2 h-6 w-6 p-0"
        >
          <Copy className="h-3 w-3" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={disconnectWallet}
          className="ml-1 h-6 w-6 p-0 text-destructive hover:text-destructive"
        >
          <LogOut className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
};

export default WalletConnect;
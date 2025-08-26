import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Shield, Users, Globe, FileCheck } from "lucide-react";

interface NavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const Navigation = ({ activeSection, onSectionChange }: NavigationProps) => {
  return (
    <nav className="bg-card border-b shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1 py-4">
          <Button
            variant={activeSection === "admin" ? "default" : "ghost"}
            onClick={() => onSectionChange("admin")}
            className="flex items-center space-x-2"
          >
            <Shield className="h-4 w-4" />
            <span>Admin Panel</span>
          </Button>
          <Button
            variant={activeSection === "verify" ? "default" : "ghost"}
            onClick={() => onSectionChange("verify")}
            className="flex items-center space-x-2"
          >
            <FileCheck className="h-4 w-4" />
            <span>Verify Certificate</span>
          </Button>
          <Button
            variant={activeSection === "explorer" ? "default" : "ghost"}
            onClick={() => onSectionChange("explorer")}
            className="flex items-center space-x-2"
          >
            <Globe className="h-4 w-4" />
            <span>Public Explorer</span>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
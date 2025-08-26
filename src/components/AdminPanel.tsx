import { useState } from "react";
import Web3 from "web3";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2, ArrowRightLeft, Calendar, Hash, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Import ABI & Address
import { CONTRACT_ABI, CONTRACT_ADDRESS } from "@/contracts/CertificateRegistryABI";

const AdminPanel = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    studentName: "",
    course: "",
    issuedBy: "",
    issuedDate: "",
    ipfsHash: "",
    certificateId: "",
    newAdminAddress: "",
  });

  // Initialize Web3
  const getContract = async () => {
    if (typeof window.ethereum === "undefined") {
      toast({
        title: "MetaMask Not Found",
        description: "Please install MetaMask",
        variant: "destructive",
      });
      return null;
    }
    const web3 = new Web3(window.ethereum as any);
    await window.ethereum.request({ method: "eth_requestAccounts" });
    const contract = new web3.eth.Contract(CONTRACT_ABI as any, CONTRACT_ADDRESS);
    return { web3, contract };
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleIssueCertificate = async () => {
    if (!formData.studentName || !formData.course || !formData.issuedBy || !formData.issuedDate || !formData.ipfsHash) {
      toast({ title: "Missing Information", description: "Fill in all fields", variant: "destructive" });
      return;
    }

    try {
      const { web3, contract } = await getContract() as any;
      const accounts = await web3.eth.getAccounts();

      await contract.methods.issueCertificate(
        formData.studentName,
        formData.course,
        formData.issuedBy,
        formData.issuedDate,
        formData.ipfsHash
      ).send({ from: accounts[0] });

      toast({ title: "Success", description: `Certificate issued for ${formData.studentName}` });
      setFormData(prev => ({ ...prev, studentName: "", course: "", issuedBy: "", issuedDate: "", ipfsHash: "" }));
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  const handleRevokeCertificate = async () => {
    if (!formData.certificateId) {
      toast({ title: "Missing ID", description: "Enter certificate ID", variant: "destructive" });
      return;
    }

    try {
      const { web3, contract } = await getContract() as any;
      const accounts = await web3.eth.getAccounts();

      await contract.methods.revokeCertificate(formData.certificateId).send({ from: accounts[0] });

      toast({ title: "Revoked", description: `Certificate ID ${formData.certificateId} revoked` });
      setFormData(prev => ({ ...prev, certificateId: "" }));
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  const handleTransferRights = async () => {
    if (!formData.newAdminAddress) {
      toast({ title: "Missing Address", description: "Enter new admin address", variant: "destructive" });
      return;
    }

    try {
      const { web3, contract } = await getContract() as any;
      const accounts = await web3.eth.getAccounts();

      await contract.methods.transferAdminRights(formData.newAdminAddress).send({ from: accounts[0] });

      toast({ title: "Transferred", description: `Rights transferred to ${formData.newAdminAddress}` });
      setFormData(prev => ({ ...prev, newAdminAddress: "" }));
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-primary text-primary-foreground p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-2">Admin Panel</h2>
        <p className="text-primary-foreground/90">Issue, revoke, and manage certificates</p>
      </div>

      <Tabs defaultValue="issue" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="issue">Issue Certificate</TabsTrigger>
          <TabsTrigger value="revoke">Revoke Certificate</TabsTrigger>
          <TabsTrigger value="transfer">Transfer Rights</TabsTrigger>
        </TabsList>

        {/* Issue Certificate Tab */}
        <TabsContent value="issue">
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Plus className="h-5 w-5" />
                <span>Issue New Certificate</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="studentName">Student Name</Label>
                  <Input id="studentName" value={formData.studentName} onChange={(e) => handleInputChange("studentName", e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="course">Course</Label>
                  <Input id="course" value={formData.course} onChange={(e) => handleInputChange("course", e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="issuedBy">Issued By</Label>
                  <Input id="issuedBy" value={formData.issuedBy} onChange={(e) => handleInputChange("issuedBy", e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="issuedDate">Issue Date</Label>
                  <Input id="issuedDate" value={formData.issuedDate} onChange={(e) => handleInputChange("issuedDate", e.target.value)} />
                </div>
              </div>
              <div>
                <Label htmlFor="ipfsHash">IPFS Hash</Label>
                <Input id="ipfsHash" value={formData.ipfsHash} onChange={(e) => handleInputChange("ipfsHash", e.target.value)} />
              </div>
              <Button onClick={handleIssueCertificate} className="w-full">Issue Certificate</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Revoke Certificate Tab */}
        <TabsContent value="revoke">
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trash2 className="h-5 w-5" />
                <span>Revoke Certificate</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Label htmlFor="certificateId">Certificate ID</Label>
              <Input id="certificateId" value={formData.certificateId} onChange={(e) => handleInputChange("certificateId", e.target.value)} />
              <Button onClick={handleRevokeCertificate} variant="destructive" className="mt-4 w-full">Revoke Certificate</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Transfer Rights Tab */}
        <TabsContent value="transfer">
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <ArrowRightLeft className="h-5 w-5" />
                <span>Transfer Admin Rights</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Label htmlFor="newAdminAddress">New Admin Address</Label>
              <Input id="newAdminAddress" value={formData.newAdminAddress} onChange={(e) => handleInputChange("newAdminAddress", e.target.value)} />
              <Button onClick={handleTransferRights} variant="secondary" className="mt-4 w-full">Transfer Rights</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminPanel;

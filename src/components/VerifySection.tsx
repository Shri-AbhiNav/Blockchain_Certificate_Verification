// import { useState } from "react";
// import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Badge } from "@/components/ui/badge";
// import { Search, FileCheck, User, Hash, CheckCircle, XCircle } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";

// interface CertificateResult {
//   id: number;
//   studentName: string;
//   course: string;
//   issuedBy: string;
//   issuedDate: string;
//   ipfsHash: string;
//   status: "valid" | "revoked";
// }

// const VerifySection = () => {
//   const { toast } = useToast();
//   const [searchData, setSearchData] = useState({
//     certificateId: "",
//     studentName: "",
//     ipfsHash: "",
//   });
//   const [searchResults, setSearchResults] = useState<CertificateResult[]>([]);
//   const [singleResult, setSingleResult] = useState<CertificateResult | null>(null);

//   // Mock data for demonstration
//   const mockCertificates: CertificateResult[] = [
//     {
//       id: 1001,
//       studentName: "John Doe",
//       course: "Blockchain Development",
//       issuedBy: "Tech University",
//       issuedDate: "22/08/2024",
//       ipfsHash: "QmZ1a2b3c4d5e6f7g8h9i0j",
//       status: "valid"
//     },
//     {
//       id: 1002,
//       studentName: "Jane Smith",
//       course: "Smart Contract Security",
//       issuedBy: "Crypto Academy",
//       issuedDate: "15/07/2024",
//       ipfsHash: "QmX9y8z7a6b5c4d3e2f1g0h",
//       status: "revoked"
//     }
//   ];

//   const handleInputChange = (field: string, value: string) => {
//     setSearchData(prev => ({ ...prev, [field]: value }));
//   };

//   const handleVerifyById = () => {
//     if (!searchData.certificateId) {
//       toast({
//         title: "Missing Certificate ID",
//         description: "Please enter a certificate ID to verify",
//         variant: "destructive",
//       });
//       return;
//     }

//     const result = mockCertificates.find(cert => cert.id.toString() === searchData.certificateId);
//     if (result) {
//       setSingleResult(result);
//       setSearchResults([]);
//       toast({
//         title: "Certificate Found",
//         description: `Certificate details loaded for ID ${searchData.certificateId}`,
//       });
//     } else {
//       setSingleResult(null);
//       toast({
//         title: "Certificate Not Found",
//         description: `No certificate found with ID ${searchData.certificateId}`,
//         variant: "destructive",
//       });
//     }
//   };

//   const handleSearchByName = () => {
//     if (!searchData.studentName) {
//       toast({
//         title: "Missing Student Name",
//         description: "Please enter a student name to search",
//         variant: "destructive",
//       });
//       return;
//     }

//     const results = mockCertificates.filter(cert => 
//       cert.studentName.toLowerCase().includes(searchData.studentName.toLowerCase())
//     );
//     setSearchResults(results);
//     setSingleResult(null);
    
//     toast({
//       title: "Search Complete",
//       description: `Found ${results.length} certificate(s) for ${searchData.studentName}`,
//     });
//   };

//   const handleSearchByHash = () => {
//     if (!searchData.ipfsHash) {
//       toast({
//         title: "Missing IPFS Hash",
//         description: "Please enter an IPFS hash to search",
//         variant: "destructive",
//       });
//       return;
//     }

//     const results = mockCertificates.filter(cert => 
//       cert.ipfsHash.toLowerCase().includes(searchData.ipfsHash.toLowerCase())
//     );
//     setSearchResults(results);
//     setSingleResult(null);
    
//     toast({
//       title: "Search Complete",
//       description: `Found ${results.length} certificate(s) with matching IPFS hash`,
//     });
//   };

//   const handleCheckValidity = () => {
//     handleVerifyById();
//   };

//   const CertificateCard = ({ certificate }: { certificate: CertificateResult }) => (
//     <Card className="shadow-soft">
//       <CardContent className="pt-6">
//         <div className="flex justify-between items-start mb-4">
//           <div>
//             <h3 className="font-semibold text-lg">Certificate #{certificate.id}</h3>
//             <p className="text-muted-foreground">{certificate.course}</p>
//           </div>
//           <Badge variant={certificate.status === "valid" ? "default" : "destructive"}>
//             {certificate.status === "valid" ? (
//               <CheckCircle className="h-3 w-3 mr-1" />
//             ) : (
//               <XCircle className="h-3 w-3 mr-1" />
//             )}
//             {certificate.status.toUpperCase()}
//           </Badge>
//         </div>
//         <div className="space-y-2 text-sm">
//           <div><strong>Student:</strong> {certificate.studentName}</div>
//           <div><strong>Issued By:</strong> {certificate.issuedBy}</div>
//           <div><strong>Issue Date:</strong> {certificate.issuedDate}</div>
//           <div><strong>IPFS Hash:</strong> <code className="bg-muted px-1 rounded">{certificate.ipfsHash}</code></div>
//         </div>
//       </CardContent>
//     </Card>
//   );

//   return (
//     <div className="space-y-6">
//       <div className="bg-gradient-primary text-primary-foreground p-6 rounded-lg">
//         <h2 className="text-2xl font-bold mb-2">Certificate Verification</h2>
//         <p className="text-primary-foreground/90">Verify and lookup certificates by various criteria</p>
//       </div>

//       <Tabs defaultValue="verify" className="w-full">
//         <TabsList className="grid w-full grid-cols-4">
//           <TabsTrigger value="verify">Verify by ID</TabsTrigger>
//           <TabsTrigger value="name">By Student</TabsTrigger>
//           <TabsTrigger value="hash">By IPFS Hash</TabsTrigger>
//           <TabsTrigger value="validity">Check Validity</TabsTrigger>
//         </TabsList>

//         <TabsContent value="verify">
//           <Card className="shadow-medium">
//             <CardHeader>
//               <CardTitle className="flex items-center space-x-2">
//                 <FileCheck className="h-5 w-5" />
//                 <span>Verify Certificate by ID</span>
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="verifyCertId">Certificate ID</Label>
//                 <Input
//                   id="verifyCertId"
//                   type="number"
//                   value={searchData.certificateId}
//                   onChange={(e) => handleInputChange("certificateId", e.target.value)}
//                   placeholder="Enter certificate ID"
//                 />
//               </div>
//               <Button onClick={handleVerifyById} className="w-full">
//                 <Search className="h-4 w-4 mr-2" />
//                 Verify Certificate
//               </Button>
//             </CardContent>
//           </Card>
//         </TabsContent>

//         <TabsContent value="name">
//           <Card className="shadow-medium">
//             <CardHeader>
//               <CardTitle className="flex items-center space-x-2">
//                 <User className="h-5 w-5" />
//                 <span>Search by Student Name</span>
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="searchName">Student Name</Label>
//                 <Input
//                   id="searchName"
//                   value={searchData.studentName}
//                   onChange={(e) => handleInputChange("studentName", e.target.value)}
//                   placeholder="Enter student name"
//                 />
//               </div>
//               <Button onClick={handleSearchByName} className="w-full">
//                 <Search className="h-4 w-4 mr-2" />
//                 Search Certificates
//               </Button>
//             </CardContent>
//           </Card>
//         </TabsContent>

//         <TabsContent value="hash">
//           <Card className="shadow-medium">
//             <CardHeader>
//               <CardTitle className="flex items-center space-x-2">
//                 <Hash className="h-5 w-5" />
//                 <span>Search by IPFS Hash</span>
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="searchHash">IPFS Hash</Label>
//                 <Input
//                   id="searchHash"
//                   value={searchData.ipfsHash}
//                   onChange={(e) => handleInputChange("ipfsHash", e.target.value)}
//                   placeholder="QmZ..."
//                 />
//               </div>
//               <Button onClick={handleSearchByHash} className="w-full">
//                 <Search className="h-4 w-4 mr-2" />
//                 Search by Hash
//               </Button>
//             </CardContent>
//           </Card>
//         </TabsContent>

//         <TabsContent value="validity">
//           <Card className="shadow-medium">
//             <CardHeader>
//               <CardTitle className="flex items-center space-x-2">
//                 <CheckCircle className="h-5 w-5" />
//                 <span>Check Certificate Validity</span>
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="validityCertId">Certificate ID</Label>
//                 <Input
//                   id="validityCertId"
//                   type="number"
//                   value={searchData.certificateId}
//                   onChange={(e) => handleInputChange("certificateId", e.target.value)}
//                   placeholder="Enter certificate ID"
//                 />
//               </div>
//               <Button onClick={handleCheckValidity} className="w-full">
//                 Check Validity Status
//               </Button>
//             </CardContent>
//           </Card>
//         </TabsContent>
//       </Tabs>

//       {/* Results Section */}
//       {singleResult && (
//         <div className="space-y-4">
//           <h3 className="text-lg font-semibold">Certificate Details</h3>
//           <CertificateCard certificate={singleResult} />
//         </div>
//       )}

//       {searchResults.length > 0 && (
//         <div className="space-y-4">
//           <h3 className="text-lg font-semibold">Search Results ({searchResults.length})</h3>
//           <div className="grid gap-4 md:grid-cols-2">
//             {searchResults.map((cert) => (
//               <CertificateCard key={cert.id} certificate={cert} />
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default VerifySection;

import { useState } from "react";
import Web3 from "web3";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Search, FileCheck, User, Hash, CheckCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { CONTRACT_ABI, CONTRACT_ADDRESS } from "@/contracts/CertificateRegistryABI"; // ✅ use this

interface CertificateResult {
  id: number;
  studentName: string;
  course: string;
  issuedBy: string;
  issuedDate: string;
  ipfsHash: string;
  status: "valid" | "revoked";
}

const VerifySection = () => {
  const { toast } = useToast();
  const [searchData, setSearchData] = useState({
    certificateId: "",
    studentName: "",
    ipfsHash: "",
  });
  const [searchResults, setSearchResults] = useState<CertificateResult[]>([]);
  const [singleResult, setSingleResult] = useState<CertificateResult | null>(null);

  let web3: Web3;
  let contract: any;

  // initialize
  if (typeof window !== "undefined" && (window as any).ethereum) {
    web3 = new Web3((window as any).ethereum);
    contract = new web3.eth.Contract(CONTRACT_ABI as any, CONTRACT_ADDRESS);
  }

  const handleInputChange = (field: string, value: string) => {
    setSearchData((prev) => ({ ...prev, [field]: value }));
  };

  const fetchCertificate = async (id: string) => {
    try {
      const cert = await contract.methods.getCertificate(id).call();
      return {
        id: cert.id,
        studentName: cert.studentName,
        course: cert.course,
        issuedBy: cert.issuedBy,
        issuedDate: cert.issuedDate,
        ipfsHash: cert.ipfsHash,
        status: cert.isRevoked ? "revoked" : "valid",
      } as CertificateResult;
    } catch (err) {
      console.error("Error fetching certificate:", err);
      return null;
    }
  };

  // ---- verify by ID ----
  const handleVerifyById = async () => {
    if (!searchData.certificateId) {
      toast({
        title: "Missing Certificate ID",
        description: "Please enter a certificate ID to verify",
        variant: "destructive",
      });
      return;
    }

    const result = await fetchCertificate(searchData.certificateId);
    if (result) {
      setSingleResult(result);
      setSearchResults([]);
      toast({
        title: "Certificate Found",
        description: `Certificate details loaded for ID ${searchData.certificateId}`,
      });
    } else {
      setSingleResult(null);
      toast({
        title: "Not Found",
        description: `No certificate found with ID ${searchData.certificateId}`,
        variant: "destructive",
      });
    }
  };

  // ---- search by name ----
  const handleSearchByName = async () => {
    if (!searchData.studentName) {
      toast({
        title: "Missing Student Name",
        description: "Please enter a student name to search",
        variant: "destructive",
      });
      return;
    }

    const total = await contract.methods.certificateCount().call();
    const results: CertificateResult[] = [];

    for (let i = 1; i <= total; i++) {
      const cert = await fetchCertificate(i.toString());
      if (cert && cert.studentName.toLowerCase().includes(searchData.studentName.toLowerCase())) {
        results.push(cert);
      }
    }

    setSearchResults(results);
    setSingleResult(null);

    toast({
      title: "Search Complete",
      description: `Found ${results.length} certificate(s) for ${searchData.studentName}`,
    });
  };

  // ---- search by IPFS hash ----
  const handleSearchByHash = async () => {
    if (!searchData.ipfsHash) {
      toast({
        title: "Missing IPFS Hash",
        description: "Please enter an IPFS hash to search",
        variant: "destructive",
      });
      return;
    }

    const total = await contract.methods.certificateCount().call();
    const results: CertificateResult[] = [];

    for (let i = 1; i <= total; i++) {
      const cert = await fetchCertificate(i.toString());
      if (cert && cert.ipfsHash.toLowerCase().includes(searchData.ipfsHash.toLowerCase())) {
        results.push(cert);
      }
    }

    setSearchResults(results);
    setSingleResult(null);

    toast({
      title: "Search Complete",
      description: `Found ${results.length} certificate(s) with matching IPFS hash`,
    });
  };

  // ---- check validity ----
  const handleCheckValidity = async () => {
    await handleVerifyById();
  };

  const CertificateCard = ({ certificate }: { certificate: CertificateResult }) => (
    <Card className="shadow-soft">
      <CardContent className="pt-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-semibold text-lg">Certificate #{certificate.id}</h3>
            <p className="text-muted-foreground">{certificate.course}</p>
          </div>
          <Badge variant={certificate.status === "valid" ? "default" : "destructive"}>
            {certificate.status === "valid" ? (
              <CheckCircle className="h-3 w-3 mr-1" />
            ) : (
              <XCircle className="h-3 w-3 mr-1" />
            )}
            {certificate.status.toUpperCase()}
          </Badge>
        </div>
        <div className="space-y-2 text-sm">
          <div><strong>Student:</strong> {certificate.studentName}</div>
          <div><strong>Issued By:</strong> {certificate.issuedBy}</div>
          <div><strong>Issue Date:</strong> {certificate.issuedDate}</div>
          <div><strong>IPFS Hash:</strong> <code className="bg-muted px-1 rounded">{certificate.ipfsHash}</code></div>
        </div>
      </CardContent>
    </Card>
  );

  return (
        <div className="space-y-6">
          <div className="bg-gradient-primary text-primary-foreground p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-2">Certificate Verification</h2>
            <p className="text-primary-foreground/90">Verify and lookup certificates by various criteria</p>
          </div>
    
          <Tabs defaultValue="verify" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="verify">Verify by ID</TabsTrigger>
              <TabsTrigger value="name">By Student</TabsTrigger>
              <TabsTrigger value="hash">By IPFS Hash</TabsTrigger>
              <TabsTrigger value="validity">Check Validity</TabsTrigger>
            </TabsList>
    
            <TabsContent value="verify">
              <Card className="shadow-medium">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileCheck className="h-5 w-5" />
                    <span>Verify Certificate by ID</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="verifyCertId">Certificate ID</Label>
                    <Input
                      id="verifyCertId"
                      type="number"
                      value={searchData.certificateId}
                      onChange={(e) => handleInputChange("certificateId", e.target.value)}
                      placeholder="Enter certificate ID"
                    />
                  </div>
                  <Button onClick={handleVerifyById} className="w-full">
                    <Search className="h-4 w-4 mr-2" />
                    Verify Certificate
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
    
            <TabsContent value="name">
              <Card className="shadow-medium">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="h-5 w-5" />
                    <span>Search by Student Name</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="searchName">Student Name</Label>
                    <Input
                      id="searchName"
                      value={searchData.studentName}
                      onChange={(e) => handleInputChange("studentName", e.target.value)}
                      placeholder="Enter student name"
                    />
                  </div>
                  <Button onClick={handleSearchByName} className="w-full">
                    <Search className="h-4 w-4 mr-2" />
                    Search Certificates
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
    
            <TabsContent value="hash">
              <Card className="shadow-medium">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Hash className="h-5 w-5" />
                    <span>Search by IPFS Hash</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="searchHash">IPFS Hash</Label>
                    <Input
                      id="searchHash"
                      value={searchData.ipfsHash}
                      onChange={(e) => handleInputChange("ipfsHash", e.target.value)}
                      placeholder="QmZ..."
                    />
                  </div>
                  <Button onClick={handleSearchByHash} className="w-full">
                    <Search className="h-4 w-4 mr-2" />
                    Search by Hash
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
    
            <TabsContent value="validity">
              <Card className="shadow-medium">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5" />
                    <span>Check Certificate Validity</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="validityCertId">Certificate ID</Label>
                    <Input
                      id="validityCertId"
                      type="number"
                      value={searchData.certificateId}
                      onChange={(e) => handleInputChange("certificateId", e.target.value)}
                      placeholder="Enter certificate ID"
                    />
                  </div>
                  <Button onClick={handleCheckValidity} className="w-full">
                    Check Validity Status
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
    
          {/* Results Section */}
          {singleResult && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Certificate Details</h3>
              <CertificateCard certificate={singleResult} />
            </div>
          )}
    
          {searchResults.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Search Results ({searchResults.length})</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {searchResults.map((cert) => (
                  <CertificateCard key={cert.id} certificate={cert} />
                ))}
              </div>
            </div>
          )}
        </div>
      );
    };

export default VerifySection;

import { useEffect, useState } from "react";
import Web3 from "web3";
import { CONTRACT_ABI, CONTRACT_ADDRESS } from "@/contracts/CertificateRegistryABI";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Globe, Search, Download, CheckCircle, XCircle } from "lucide-react";

interface Certificate {
  id: number;
  studentName: string;
  course: string;
  issuedBy: string;
  issuedDate: string;
  status: "valid" | "revoked";
  ipfsHash: string;
}

const PublicExplorer = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "valid" | "revoked">("all");

  // Load blockchain data
  useEffect(() => {
    const loadCertificates = async () => {
      if (typeof window.ethereum === "undefined") {
        console.error("MetaMask not installed");
        return;
      }

      try {
        const web3 = new Web3(window.ethereum);
        const contract = new web3.eth.Contract(CONTRACT_ABI as any, CONTRACT_ADDRESS);

        const total: number = await contract.methods.certificateCount().call();

        const certs: Certificate[] = [];
        for (let i = 1; i <= Number(total); i++) {
          const cert = await contract.methods.getCertificate(i).call();

          certs.push({
            id: Number(cert[0]), // ID
            studentName: cert[1],
            course: cert[2],
            issuedBy: cert[3],
            issuedDate: new Date(Number(cert[4]) * 1000).toLocaleDateString(),
            status: cert[5] ? "revoked" : "valid",
            ipfsHash: cert[6],
          });
        }

        setCertificates(certs);
      } catch (err) {
        console.error("Error loading certificates:", err);
      }
    };

    loadCertificates();
  }, []);

  // Filtering logic
  const filteredCertificates = certificates.filter((cert) => {
    const matchesSearch =
      searchTerm === "" ||
      cert.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.issuedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.id.toString().includes(searchTerm);

    const matchesFilter = filterStatus === "all" || cert.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const validCount = certificates.filter((c) => c.status === "valid").length;
  const revokedCount = certificates.filter((c) => c.status === "revoked").length;

  // Export as CSV
  const handleExportData = () => {
    const csvContent = [
      ["ID", "Student Name", "Course", "Issued By", "Issue Date", "Status", "IPFS Hash"],
      ...filteredCertificates.map((cert) => [
        cert.id.toString(),
        cert.studentName,
        cert.course,
        cert.issuedBy,
        cert.issuedDate,
        cert.status,
        cert.ipfsHash,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "certificates.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-primary text-primary-foreground p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-2">Public Certificate Explorer</h2>
        <p className="text-primary-foreground/90">Browse all certificates in the blockchain registry</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">{certificates.length}</p>
                <p className="text-muted-foreground">Total Certificates</p>
              </div>
              <Globe className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-success">{validCount}</p>
                <p className="text-muted-foreground">Valid Certificates</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-destructive">{revokedCount}</p>
                <p className="text-muted-foreground">Revoked Certificates</p>
              </div>
              <XCircle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter Controls */}
      <Card className="shadow-medium">
        <CardHeader>
          <CardTitle>Certificate Registry</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by ID, student name, course, or issuer..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterStatus === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("all")}
              >
                All
              </Button>
              <Button
                variant={filterStatus === "valid" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("valid")}
              >
                Valid
              </Button>
              <Button
                variant={filterStatus === "revoked" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("revoked")}
              >
                Revoked
              </Button>
              <Button variant="outline" size="sm" onClick={handleExportData}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Certificates Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">ID</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Issued By</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-40">Certificate File</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCertificates.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                      No certificates found matching your criteria
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredCertificates.map((certificate) => (
                    <TableRow key={certificate.id}>
                      <TableCell className="font-mono">{certificate.id}</TableCell>
                      <TableCell className="font-medium">{certificate.studentName}</TableCell>
                      <TableCell>{certificate.course}</TableCell>
                      <TableCell>{certificate.issuedBy}</TableCell>
                      <TableCell>{certificate.issuedDate}</TableCell>
                      <TableCell>
                        <Badge variant={certificate.status === "valid" ? "default" : "destructive"}>
                          {certificate.status === "valid" ? (
                            <CheckCircle className="h-3 w-3 mr-1" />
                          ) : (
                            <XCircle className="h-3 w-3 mr-1" />
                          )}
                          {certificate.status.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <a
                          href={`https://ipfs.io/ipfs/${certificate.ipfsHash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          View PDF
                        </a>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="text-sm text-muted-foreground">
            Showing {filteredCertificates.length} of {certificates.length} certificates
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PublicExplorer;

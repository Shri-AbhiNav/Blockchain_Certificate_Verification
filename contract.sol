// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CertificateRegistry {
    struct Certificate {
        string studentName;
        string course;
        string issuedBy;
        string issuedDate;
        string ipfsHash;
        bool valid;
    }


    mapping(uint256 => Certificate) private certificates;
    mapping(bytes32 => uint256[]) private studentCertificates; //Convert from keccak256 = keccak(studentName) → certIds[]
    mapping(string => uint256[]) private ipfsToCertIds;

    uint256 public certCount;
    address public admin;

    event CertificateIssued(
        uint256 indexed certId,
        string studentName,
        string course,
        string issuedBy,
        string issuedDate,
        string ipfsHash
    );

    event CertificateRevoked(uint256 indexed certId);
    event AdminTransferred(address indexed oldAdmin, address indexed newAdmin);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can call");
        _;
    }

    constructor() {
        admin = msg.sender;
    }

    function transferAdmin(address newAdmin) external onlyAdmin {
        require(newAdmin != address(0), "Invalid address");
        emit AdminTransferred(admin, newAdmin);
        admin = newAdmin;
    }

    function issueCertificate(
        string memory _studentName,
        string memory _course,
        string memory _issuedBy,
        string memory _issuedDate,
        string memory _ipfsHash
    ) external onlyAdmin {
        certCount++;
        certificates[certCount] = Certificate(
            _studentName,
            _course,
            _issuedBy,
            _issuedDate,
            _ipfsHash,
            true
        );

        studentCertificates[keccak256(abi.encodePacked(_studentName))].push(certCount);
        ipfsToCertIds[_ipfsHash].push(certCount);

        emit CertificateIssued(certCount, _studentName, _course, _issuedBy, _issuedDate, _ipfsHash);
    }

    function revokeCertificate(uint256 _certId) external onlyAdmin {
        require(certificates[_certId].valid, "Certificate already revoked");
        certificates[_certId].valid = false;
        emit CertificateRevoked(_certId);
    }

    function verifyCertificate(uint256 _certId) external view returns (Certificate memory) {
        return certificates[_certId];
    }

    function getCertificatesByStudent(string memory _studentName) external view returns (uint256[] memory) {
        return studentCertificates[keccak256(abi.encodePacked(_studentName))];
    }

    function getCertificatesByIPFS(string memory _ipfsHash) external view returns (uint256[] memory) {
        return ipfsToCertIds[_ipfsHash];
    }

    function isValid(uint256 _certId) external view returns (bool) {
        return certificates[_certId].valid;
    }

    function getAllCertificates() external view returns (Certificate[] memory) {
        Certificate[] memory all = new Certificate[](certCount);
        for (uint256 i = 1; i <= certCount; i++) {
            all[i - 1] = certificates[i];
        }
        return all;
    }
}

    //0x539C59D47EA49391E4Ba805d0409939a6A7CCe51
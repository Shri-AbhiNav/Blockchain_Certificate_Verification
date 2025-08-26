# 📜 Blockchain Certificate Verification System  

## 🔹 About  
This project is a **Blockchain-based Certificate Verification System** built on the **Polygon Amoy Testnet**.  
It enables institutions to issue **tamper-proof digital certificates** that can be easily verified by anyone on the blockchain.  

---

## 🔹 Key Highlights  
- 🎓 **Universities/Organizations** can issue certificates securely.  
- 👩‍💼 **Students** own their certificates in their wallets.  
- 🏢 **Employers** can verify authenticity instantly via blockchain, preventing fraud.  
- 🔗 **Certificates** are stored on **IPFS** for decentralized file storage.  

---

## 🔹 Features  
✅ Issue Certificates (only admin/authorized issuer)  
✅ Store certificate details on blockchain (student name, course, issuer, date, IPFS link)  
✅ Verify Certificates using Certificate ID or QR Code  
✅ Immutable and tamper-proof records  
✅ QR Code for easy verification  

---

## 🔹 Tech Stack  
- **Solidity** – Smart Contracts  
- **Polygon Amoy Testnet** – Blockchain Deployment  
- **Remix IDE** – Contract deployment  
- **Web3.js / Ethers.js** – Blockchain interaction in frontend  
- **React / Bootstrap** – Frontend UI  
- **IPFS (Pinata / Web3.Storage)** – Decentralized file storage  
- **MetaMask** – Wallet integration  

---

## 🔹 How It Works  
1. **Issuer** (University/Organization) connects MetaMask and issues a certificate with student details + IPFS hash.  
2. Certificate ID + QR Code generated for the student.  
3. **Verifier** (employer/other institution) enters the Certificate ID or scans the QR code.  
4. The system fetches certificate details from the blockchain and confirms validity.  

---

## 🔹 Demo Flow  
- **Step 1:** Issue a certificate → Get Certificate ID (e.g., `1`)  
- **Step 2:** Verify Certificate `1` → Returns:  

```json
{
  "studentName": "Shri Abhinav",
  "course": "Blockchain Web3",
  "issuedBy": "GBU, Greater Noida",
  "issuedDate": "2024-08-24",
  "ipfsHash": "ipfs://bafkreih3wgvy7ncoq3qx3lcnztr3jqc4zp26euvxvao4qq2trlma6ooepq",
  "valid": true
}

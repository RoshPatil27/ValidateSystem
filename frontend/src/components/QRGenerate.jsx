import React, { useState } from "react";
import API from "../services/api";
import styled from "styled-components";

const Container = styled.div`
  width: 350px;
  margin: 30px auto;
  padding: 25px;
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const Title = styled.h2`
  margin-bottom: 20px;
  color: #333;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  margin-bottom: 12px;
  border-radius: 5px;
  border: 1px solid #ccc;
  font-size: 14px;
  box-sizing: border-box;

  &:focus {
    border-color: #17a2b8;
    outline: none;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 10px;
  background: #17a2b8;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 15px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #117a8b;
  }
`;

const QRImage = styled.img`
  margin-top: 15px;
  width: 180px;
  height: 180px;
  border-radius: 8px;
  border: 1px solid #ddd;
  padding: 5px;
  background: #f8f9fa;
`;

function QRGenerator() {
  const [data, setData] = useState("");
  const [qrUrl, setQrUrl] = useState("");

  const generateQR = async () => {
    const res = await API.post("/generate-qr", { data }, { responseType: "blob" });
    setQrUrl(URL.createObjectURL(res.data));
  };

  return (
    <Container>
      <Title>QR Code Generator</Title>

      <Input
        placeholder="Enter text or URL"
        onChange={e => setData(e.target.value)}
      />

      <Button onClick={generateQR}>Generate QR</Button>

      {qrUrl && <QRImage src={qrUrl} alt="QR Code" />}
    </Container>
  );
}

export default QRGenerator;

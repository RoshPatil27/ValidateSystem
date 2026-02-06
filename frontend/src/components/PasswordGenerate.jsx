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

const Button = styled.button`
  width: 100%;
  padding: 10px;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 15px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #1e7e34;
  }
`;

const PasswordBox = styled.p`
  margin-top: 15px;
  padding: 10px;
  background: #f4f6f8;
  border-radius: 5px;
  font-weight: bold;
  color: #333;
  word-break: break-all;
`;

function PasswordGenerator() {
  const [password, setPassword] = useState("");

  const generatePassword = async () => {
    const res = await API.get("/generate-password");
    setPassword(res.data.password);
  };

  return (
    <Container>
      <Title>Password Generator</Title>
      <Button onClick={generatePassword}>Generate Password</Button>
      {password && <PasswordBox>{password}</PasswordBox>}
    </Container>
  );
}

export default PasswordGenerator;

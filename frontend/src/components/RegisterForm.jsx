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
`;

const Title = styled.h2`
  text-align: center;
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
    border-color: #007bff;
    outline: none;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 10px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 15px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #0056b3;
  }
`;

function RegisterForm() {
  const [form, setForm] = useState({ email: "", phone: "", password: "" });

  const handleSubmit = async () => {
    const res = await API.post("/register", form);
    alert(res.data.message || res.data.error);
  };

  return (
    <Container>
      <Title>User Registration</Title>

      <Input
        type="email"
        placeholder="Email"
        onChange={e => setForm({ ...form, email: e.target.value })}
      />

      <Input
        type="tel"
        placeholder="Phone"
        onChange={e => setForm({ ...form, phone: e.target.value })}
      />

      <Input
        type="password"
        placeholder="Password"
        onChange={e => setForm({ ...form, password: e.target.value })}
      />

      <Button onClick={handleSubmit}>Register</Button>
    </Container>
  );
}

export default RegisterForm;

import React from "react";
import styled from "styled-components";
import RegisterForm from "./components/RegisterForm";
import PasswordGenerator from "./components/PasswordGenerate";
import QRGenerator from "./components/QRGenerate";

const Page = styled.div`
  min-height: 100vh;
  
  padding: 40px 20px;
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 40px;
  color: #333;
`;

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 25px;
`;

function App() {
  return (
    <Page>
      <Title>Validation & Generator System</Title>
      <Grid>
        <RegisterForm />
        <PasswordGenerator />
        <QRGenerator />
      </Grid>
    </Page>
  );
}

export default App;

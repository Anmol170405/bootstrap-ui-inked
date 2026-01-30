import React, { useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import NavbarComp from "./components/NavbarComp";
import FormComp from "./components/FormComp";
import OutputCard from "./components/OutputCard";
import AboutComp from "./components/AboutComp";
import "./App.css";

function App() {
  const [data, setData] = useState(null);
  const [role, setRole] = useState("user"); // user | admin
  const [activeSection, setActiveSection] = useState("form"); // form or about

  return (
    <>
      <NavbarComp setActiveSection={setActiveSection} />

      <Container style={{ marginTop: "80px" }}>
        {/* Role toggle */}
        <div className="role-toggle">
          <Button
            size="sm"
            variant="outline-dark"
            onClick={() =>
              setRole(role === "user" ? "admin" : "user")
            }
          >
            Switch to {role === "user" ? "Admin" : "User"} Mode
          </Button>
        </div>

        {/* Conditionally render sections */}
        {activeSection === "form" && (
          <Row>
            <Col md={6}>
              <FormComp setData={setData} role={role} />
            </Col>
            <Col md={6}>
              <OutputCard data={data} role={role} setData={setData} />
            </Col>
          </Row>
        )}

        {activeSection === "about" && <AboutComp />}
      </Container>
    </>
  );
}

export default App;

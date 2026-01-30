import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";

function NavbarComp({ setActiveSection }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand>Inked</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto">
            <Nav.Link onClick={() => setActiveSection("form")}>Form</Nav.Link>
            <Nav.Link onClick={() => setActiveSection("about")}>About</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComp;

import React, { useState } from "react";
import { Form, Button, Spinner, Modal } from "react-bootstrap";
import { CheckCircle } from "react-bootstrap-icons"; // Bootstrap icon

function FormComp({ setData, role }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  if (role === "admin") return <p>Admin mode enabled. Form submission disabled.</p>;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return alert("All fields required");
    if (!email.includes("@")) return alert("Invalid email");

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setData({ name, email, message });
      setShowModal(true);
      setName(""); setEmail(""); setMessage("");
      setTimeout(() => setShowModal(false), 3000);
    }, 1200);
  };

  return (
    <div id="formSection">
      <h4>Message Form</h4>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control value={name} onChange={(e) => setName(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control value={email} onChange={(e) => setEmail(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Message</Form.Label>
          <Form.Control as="textarea" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} />
        </Form.Group>

        <Button variant="dark" type="submit" disabled={loading}>
          {loading ? <Spinner size="sm" /> : "Submit"}
        </Button>
      </Form>

      <Modal
        show={showModal}
        centered
        dialogClassName="custom-modal"
        backdrop={false}
      >
        <Modal.Body className="text-center">
          <CheckCircle color="green" size={48} className="mb-2" />
          <p style={{ fontWeight: "bold" }}>Message sent successfully!</p>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default FormComp;

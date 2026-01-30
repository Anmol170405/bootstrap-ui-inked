import React from "react";
import { Card, Button } from "react-bootstrap";

function OutputCard({ data, role, setData }) {
  if (role !== "admin") return null;
  if (!data) return <p>No submissions yet.</p>;

  return (
    <Card className="output-card">
      <Card.Body>
        <Card.Title>Stored Entry</Card.Title>
        <Card.Text><b>Name:</b> {data.name}</Card.Text>
        <Card.Text><b>Email:</b> {data.email}</Card.Text>
        <Card.Text><b>Message:</b> {data.message}</Card.Text>

        <Button
          variant="outline-dark"
          size="sm"
          onClick={() => setData(null)}
        >
          Delete
        </Button>
      </Card.Body>
    </Card>
  );
}

export default OutputCard;

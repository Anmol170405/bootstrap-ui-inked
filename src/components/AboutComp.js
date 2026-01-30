import React from "react";
import { Card } from "react-bootstrap";

function AboutComp() {
  return (
    <Card className="about-card text-justify">
      <Card.Body>
        <Card.Title className="text-center">About Inked</Card.Title>

        <Card.Text>
          <strong>Inked</strong> is a minimal UI playground built with React and Bootstrap.
          It explores how forms, cards, modals, and spinners can be combined
          to create clean, responsive, and interactive interfaces with a
          subtle black-and-white theme.
        </Card.Text>

        <Card.Text>
          Designed for experimentation and learning, it balances functionality
          with visual clarity — emphasizing layout, typography, and micro-interactions.
        </Card.Text>

        <Card.Text>
          <strong>Created by:</strong> Anmol Rai, AI/ML enthusiast, curious about front-end design,
          and driven to combine structured coding with aesthetic minimalism.
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default AboutComp;

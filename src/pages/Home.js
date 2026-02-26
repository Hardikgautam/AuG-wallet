import React from "react";
import { Container } from "reactstrap";
import Base from "../components/Base";
import FeatureGrid from "../components/FeatureGrid";

const Home = () => {
  return (
    <Base>
      <Container className="my-5">
        <h2 className="fw-bold text-primary mb-4">Banking Dashboard</h2>
        <FeatureGrid />
      </Container>
    </Base>
  );
};

export default Home;

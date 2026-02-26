import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  CardImg,
  CardTitle,
} from "reactstrap";
import { useNavigate } from "react-router-dom";
import Base from "../components/Base";

const CustomerDashboard = () => {
  const navigate = useNavigate();

  const actions = [
    {
      title: "Add New Customer",
      description: "Register a new customer into the Oracle Database.",
      image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
      link: "/add-customer",
      color: "primary",
    },
    {
      title: "Search by Last Name",
      description: "Find customers using their Last Name (Strict CAPS).",
      image: "https://cdn-icons-png.flaticon.com/512/954/954591.png",
      link: "/search-lastname",
      color: "success",
    },
    {
      title: "Quick Search",
      description: "Search using partial first names (Contains/Like).",
      image: "https://cdn-icons-png.flaticon.com/512/1222/1222566.png",
      link: "/search-name",
      color: "warning",
    },
    {
      title: "Verify Account",
      description: "Validate if a user exists using Email and Password.",
      image: "https://cdn-icons-png.flaticon.com/512/1000/1000997.png",
      link: "/login",
      color: "info",
    },
  ];

  return (
    <Base>
      <Container className="mt-5">
        <h2 className="text-center mb-4">Customer Management System</h2>
        <Row>
          {actions.map((item, index) => (
            <Col md={3} key={index} className="mb-4">
              <Card className="h-100 shadow border-0 text-center">
                <CardBody>
                  <CardImg
                    top
                    src={item.image}
                    alt={item.title}
                    style={{ width: "80px", margin: "0 auto 15px" }}
                  />
                  <CardTitle tag="h5">{item.title}</CardTitle>
                  <p className="text-muted small">{item.description}</p>
                  <Button
                    color={item.color}
                    onClick={() => navigate(item.link)}
                  >
                    Go to {item.title.split(" ")[0]}
                  </Button>
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </Base>
  );
};

export default CustomerDashboard;

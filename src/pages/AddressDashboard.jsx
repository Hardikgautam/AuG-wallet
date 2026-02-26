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

const AddressDashboard = () => {
  const navigate = useNavigate();

  const actions = [
    {
      title: "Verified Addresses",
      description:
        "View addresses where 'Line 2' is fully documented (Not Null).",
      image: "https://cdn-icons-png.flaticon.com/512/447/447031.png",
      link: "/view-addresses",
      color: "success",
    },
    {
      title: "Incomplete Addresses",
      description:
        "Audit addresses missing 'Line 2' information (Null values).",
      image: "https://cdn-icons-png.flaticon.com/512/2797/2797387.png",
      link: "/view-addresses",
      color: "danger",
    },
  ];

  return (
    <Base>
      <Container className="mt-5">
        <h2 className="text-center mb-4">Address Audit Dashboard</h2>
        <Row className="justify-content-center">
          {actions.map((item, index) => (
            <Col md={4} key={index} className="mb-4">
              <Card className="h-100 shadow border-0 text-center">
                <CardBody>
                  <CardImg
                    top
                    src={item.image}
                    style={{ width: "80px", margin: "0 auto 15px" }}
                  />
                  <CardTitle tag="h5">{item.title}</CardTitle>
                  <p className="text-muted small">{item.description}</p>
                  <Button
                    color={item.color}
                    onClick={() => navigate(item.link)}
                  >
                    Audit Now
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

export default AddressDashboard;

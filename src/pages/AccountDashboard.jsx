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

const AccountDashboard = () => {
  const navigate = useNavigate();

  const actions = [
    {
      title: "Open New Account",
      description:
        "Create a Savings, Current, or Loan account for existing customers.",
      image: "https://cdn-icons-png.flaticon.com/512/2830/2830284.png",
      link: "/create-account",
      color: "primary",
    },
    {
      title: "Search by Email",
      description:
        "Find all bank accounts associated with a specific email ID.",
      image: "https://cdn-icons-png.flaticon.com/512/542/542689.png",
      link: "/search-accounts",
      color: "success",
    },
    {
      title: "Balance Inquiry",
      description: "Filter accounts by minimum or maximum opening balances.",
      image: "https://cdn-icons-png.flaticon.com/512/2488/2488749.png",
      link: "/search-accounts",
      color: "warning",
    },
    {
      title: "Account Types",
      description:
        "View distinct account categories like RD, Loan, and Salary.",
      image: "https://cdn-icons-png.flaticon.com/512/2631/2631468.png",
      link: "/view-account-types",
      color: "info",
    },
  ];

  return (
    <Base>
      <Container className="mt-5">
        <h2 className="text-center mb-4">Account Management Center</h2>
        <Row>
          {actions.map((item, index) => (
            <Col md={3} key={index} className="mb-4">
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
                    Explore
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

export default AccountDashboard;

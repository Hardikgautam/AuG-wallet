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

const TransactionDashboard = () => {
  const navigate = useNavigate();

  const actions = [
    {
      title: "Cash Deposit",
      description: "Add funds to any active customer account instantly.",
      image: "https://cdn-icons-png.flaticon.com/512/2489/2489756.png",
      link: "/transactions",
      color: "success",
    },
    {
      title: "Withdraw Funds",
      description:
        "Process cash withdrawals from a customer's savings or current account.",
      image: "https://cdn-icons-png.flaticon.com/512/4221/4221619.png",
      link: "/transactions",
      color: "danger",
    },
    {
      title: "Fund Transfer",
      description: "Move money safely between two different account numbers.",
      image: "https://cdn-icons-png.flaticon.com/512/639/639365.png",
      link: "/transactions",
      color: "primary",
    },
    {
      title: "Transaction History",
      description: "View all past deposits and withdrawals from the log.",
      image: "https://cdn-icons-png.flaticon.com/512/2645/2645857.png",
      link: "/transaction-history",
      color: "info",
    },
  ];

  return (
    <Base>
      <Container className="mt-5">
        <h2 className="text-center mb-4">Transaction Control Panel</h2>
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
                    Perform Action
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

export default TransactionDashboard;

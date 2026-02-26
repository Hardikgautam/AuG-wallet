import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Input,
  Button,
  Table,
  Card,
  CardBody,
  Alert,
} from "reactstrap";
import Base from "../components/Base";
import {
  getAccountsByEmail,
  getAccountsByBalanceGreater,
} from "../services/accountService";

const AccountSearch = () => {
  const [searchVal, setSearchVal] = useState("");
  const [accounts, setAccounts] = useState([]);
  const [error, setError] = useState("");

  const handleEmailSearch = () => {
    setError("");
    getAccountsByEmail(searchVal)
      .then((res) => {
        setAccounts(res.data.data || []);
      })
      .catch(() => setError("No accounts found for this email."));
  };

  const handleBalanceSearch = () => {
    setError("");
    getAccountsByBalanceGreater(searchVal)
      .then((res) => {
        setAccounts(res.data.data || []);
      })
      .catch(() => setError("No accounts found with higher balance."));
  };

  return (
    <Base>
      <Container className="mt-5">
        <Card className="mb-4 shadow-sm">
          <CardBody>
            <h3>Account Search Center</h3>
            <Row className="mt-3">
              <Col md={8}>
                <Input
                  placeholder="Enter Email or Min Balance..."
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                />
              </Col>
              <Col md={4}>
                <Button
                  color="primary"
                  className="me-2"
                  onClick={handleEmailSearch}
                >
                  By Email
                </Button>
                <Button color="success" onClick={handleBalanceSearch}>
                  By Min Bal
                </Button>
              </Col>
            </Row>
          </CardBody>
        </Card>

        {error && <Alert color="warning">{error}</Alert>}

        {accounts.length > 0 && (
          <Table striped hover responsive className="bg-white shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>Acc Number</th>
                <th>Type</th>
                <th>Balance</th>
                <th>Opening Date</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((acc, i) => (
                <tr key={i}>
                  <td>{acc.accountNumber}</td>
                  <td>{acc.accountType}</td>
                  <td>₹{acc.openingBalance}</td>
                  <td>{acc.openingDate}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Container>
    </Base>
  );
};

export default AccountSearch;

import React, { useState } from "react";
import {
  Container,
  Input,
  Button,
  Table,
  Alert,
  Row,
  Col,
  FormGroup,
  Label,
} from "reactstrap";
import Base from "../components/Base";
import {
  getByLastName,
  findByFirstNameContaining,
} from "../services/customerService";

const SearchCustomer = () => {
  const [query, setQuery] = useState("");
  const [searchType, setSearchType] = useState("LAST_NAME");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = () => {
    setError("");
    setResults([]);

    const apiCall =
      searchType === "LAST_NAME"
        ? getByLastName(query.toUpperCase())
        : findByFirstNameContaining(query);
    apiCall
      .then((res) => {
        if (res.data.data && res.data.data.length > 0) {
          setResults(res.data.data);
        } else {
          setError("No matching records found.");
        }
      })
      .catch(() => {
        setError("Error connecting to server or no data found.");
      });
  };

  return (
    <Base>
      <Container className="mt-5">
        <h3 className="mb-4">Customer Search Center</h3>

        <Row className="mb-4">
          <Col md={4}>
            <FormGroup>
              <Label for="type">Search By:</Label>
              <Input
                type="select"
                id="type"
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
              >
                <option value="LAST_NAME">Last Name (Exact)</option>
                <option value="FIRST_NAME">First Name (Contains)</option>
              </Input>
            </FormGroup>
          </Col>
          <Col md={6}>
            <FormGroup>
              <Label for="query">Search Text:</Label>
              <Input
                id="query"
                placeholder={
                  searchType === "LAST_NAME"
                    ? "Example: SHARMA"
                    : "Example: Kar"
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </FormGroup>
          </Col>
          <Col md={2} className="d-flex align-items-end">
            <Button
              color="primary"
              block
              onClick={handleSearch}
              className="mb-3"
            >
              Search
            </Button>
          </Col>
        </Row>

        {error && <Alert color="danger">{error}</Alert>}

        {results.length > 0 && (
          <Table striped bordered hover responsive className="shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Gender</th>
              </tr>
            </thead>
            <tbody>
              {results.map((c, i) => (
                <tr key={i}>
                  <td>{c.firstName}</td>
                  <td>{c.lastName}</td>
                  <td>{c.gender}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Container>
    </Base>
  );
};

export default SearchCustomer;

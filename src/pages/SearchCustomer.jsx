import React, { useState, useEffect, useMemo } from "react"; // Added useMemo
import {
  Container,
  Table,
  Input,
  Row,
  Col,
  Button,
  Pagination,
  PaginationItem,
  PaginationLink,
  Spinner,
  Card,
  CardBody,
  Form,
  FormGroup,
  Label,
} from "reactstrap";
import Base from "../components/Base";
import { getAllCustomers } from "../services/customerService";

const SearchCustomer = () => {
  const [customerData, setCustomerData] = useState({
    content: [],
    totalPages: 0,
    totalElements: 0,
    number: 0,
    last: false,
  });

  const [params, setParams] = useState({
    page: 0,
    size: 5,
    search: "",
    sortBy: "firstName",
    sortDir: "asc",
  });

  const [loading, setLoading] = useState(false);
  const [jumpPage, setJumpPage] = useState(1);

  // 1. Create a stable version of params using useMemo
  // This ensures 'params' only "changes" when its actual values change.
  const stableParams = useMemo(
    () => ({
      page: params.page,
      size: params.size,
      search: params.search,
      sortBy: params.sortBy,
      sortDir: params.sortDir,
    }),
    [params.page, params.size, params.search, params.sortBy, params.sortDir],
  );

  // 2. Fetch logic inside useEffect with stableParams as dependency
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // We pass stableParams here
        const res = await getAllCustomers(stableParams);
        // Note: Your backend returns ApiResponse, so we access res.data.data
        setCustomerData(res.data.data);
        setJumpPage(res.data.data.number + 1);
      } catch (error) {
        console.error("Error loading customer data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [stableParams]); // This is now a safe and complete dependency

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setParams({ ...params, page: 0 });
  };

  const handleJumpPage = (e) => {
    e.preventDefault();
    const p = parseInt(jumpPage) - 1;
    if (p >= 0 && p < customerData.totalPages) {
      setParams({ ...params, page: p });
    } else {
      alert("Invalid page number!");
    }
  };

  return (
    <Base>
      <Container className="py-4">
        <Card className="mb-4 border-0 shadow-sm bg-light">
          <CardBody>
            <h5 className="text-info fw-bold mb-3">
              Customer Directory Filters
            </h5>
            <Form onSubmit={handleSearchSubmit}>
              <Row className="align-items-end g-3">
                <Col md={4}>
                  <FormGroup className="mb-0">
                    <Label className="small fw-bold text-secondary">
                      Search Keyword
                    </Label>
                    <Input
                      type="text"
                      placeholder="Name, Email, or Phone..."
                      value={params.search}
                      onChange={(e) =>
                        setParams({ ...params, search: e.target.value })
                      }
                    />
                  </FormGroup>
                </Col>
                <Col md={2}>
                  <FormGroup className="mb-0">
                    <Label className="small fw-bold text-secondary">
                      Records/Page
                    </Label>
                    <Input
                      type="select"
                      value={params.size}
                      onChange={(e) =>
                        setParams({
                          ...params,
                          size: parseInt(e.target.value),
                          page: 0,
                        })
                      }
                    >
                      <option value="5">5 Per Page</option>
                      <option value="10">10 Per Page</option>
                      <option value="20">20 Per Page</option>
                    </Input>
                  </FormGroup>
                </Col>
                <Col md={3}>
                  <FormGroup className="mb-0">
                    <Label className="small fw-bold text-secondary">
                      Sort By
                    </Label>
                    <Input
                      type="select"
                      value={params.sortBy}
                      onChange={(e) =>
                        setParams({ ...params, sortBy: e.target.value })
                      }
                    >
                      <option value="firstName">First Name</option>
                      <option value="lastName">Last Name</option>
                      <option value="emailId">Email Address</option>
                    </Input>
                  </FormGroup>
                </Col>
                <Col md={3}>
                  <Button
                    color="info"
                    block
                    className="fw-bold text-white shadow-sm"
                  >
                    Apply Filters
                  </Button>
                </Col>
              </Row>
            </Form>
          </CardBody>
        </Card>

        {loading ? (
          <div className="text-center my-5 py-5">
            <Spinner color="info" style={{ width: "3rem", height: "3rem" }} />
            <p className="mt-2 text-muted">Retrieving data...</p>
          </div>
        ) : (
          <div className="bg-white p-3 shadow-sm rounded-3 border">
            <Table hover responsive className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th className="border-0">ID</th>
                  <th className="border-0">Full Name</th>
                  <th className="border-0">Email ID</th>
                  <th className="border-0">Contact Number</th>
                </tr>
              </thead>
              <tbody>
                {customerData.content && customerData.content.length > 0 ? (
                  customerData.content.map((c) => (
                    <tr key={c.customerId}>
                      <td className="fw-bold text-info">#{c.customerId}</td>
                      <td>
                        {c.firstName} {c.lastName}
                      </td>
                      <td>{c.emailId}</td>
                      <td>{c.contactNo}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-4 text-muted">
                      No records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>

            <hr className="text-light" />
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center px-2">
              <div className="text-muted small">
                Page <strong>{customerData.number + 1}</strong> of{" "}
                <strong>{customerData.totalPages}</strong>
              </div>

              <div className="d-flex align-items-center">
                <Form
                  inline
                  onSubmit={handleJumpPage}
                  className="d-flex align-items-center me-3"
                >
                  <Input
                    type="number"
                    size="sm"
                    style={{ width: "70px" }}
                    value={jumpPage}
                    min="1"
                    max={customerData.totalPages}
                    onChange={(e) => setJumpPage(e.target.value)}
                  />
                  <Button size="sm" color="outline-info" className="ms-1">
                    Go
                  </Button>
                </Form>

                <Pagination className="mb-0 shadow-sm">
                  <PaginationItem disabled={params.page === 0}>
                    <PaginationLink
                      previous
                      onClick={() =>
                        setParams({ ...params, page: params.page - 1 })
                      }
                    />
                  </PaginationItem>
                  <PaginationItem active>
                    <PaginationLink className="bg-info border-info">
                      {customerData.number + 1}
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem disabled={customerData.last}>
                    <PaginationLink
                      next
                      onClick={() =>
                        setParams({ ...params, page: params.page + 1 })
                      }
                    />
                  </PaginationItem>
                </Pagination>
              </div>
            </div>
          </div>
        )}
      </Container>
    </Base>
  );
};

export default SearchCustomer;

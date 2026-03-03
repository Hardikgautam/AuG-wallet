import React, { useState } from "react";
import {
  Container,
  Card,
  CardBody,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Alert,
  Spinner,
  Table,
} from "reactstrap";
import Base from "../components/Base";
import { getDocumentByType } from "../services/imageService";

const DOC_TYPES = ["AADHAR", "PAN", "LICENSE"];

const GetDocumentByTypePage = () => {
  const [customerId, setCustomerId] = useState("");
  const [docType, setDocType] = useState("AADHAR");
  const [doc, setDoc] = useState(null);
  const [msg, setMsg] = useState({ text: "", color: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerId)
      return setMsg({ text: "Please enter a Customer ID.", color: "warning" });
    setLoading(true);
    setDoc(null);
    setMsg({ text: "", color: "" });
    try {
      const res = await getDocumentByType(parseInt(customerId), docType);
      const data = res.data.data;
      if (
        !data ||
        (typeof data === "object" && Object.keys(data).length === 0)
      ) {
        setMsg({
          text: `No ${docType} document found for this customer.`,
          color: "warning",
        });
      } else {
        setDoc(data);
        setMsg({ text: res.data.message, color: "success" });
      }
    } catch (err) {
      setMsg({
        text: err.response?.data?.message || "Failed to fetch.",
        color: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Base>
      <Container className="py-5" style={{ maxWidth: "600px" }}>
        <Card className="shadow border-0">
          <CardBody className="p-4">
            <h3 className="text-center text-info fw-bold mb-4">
              Get Document by Type
            </h3>
            {msg.text && (
              <Alert
                color={msg.color}
                toggle={() => setMsg({ text: "", color: "" })}
              >
                {msg.text}
              </Alert>
            )}
            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label className="fw-bold">
                  Customer ID <span className="text-danger">*</span>
                </Label>
                <Input
                  type="number"
                  min="1"
                  placeholder="Enter Customer ID"
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                  disabled={loading}
                />
              </FormGroup>
              <FormGroup className="mt-3">
                <Label className="fw-bold">
                  Document Type <span className="text-danger">*</span>
                </Label>
                <Input
                  type="select"
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  disabled={loading}
                >
                  {DOC_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </Input>
              </FormGroup>
              <Button color="info" block className="mt-3" disabled={loading}>
                {loading ? (
                  <>
                    <Spinner size="sm" className="me-2" />
                    Fetching...
                  </>
                ) : (
                  "Fetch Document"
                )}
              </Button>
            </Form>
            {doc && (
              <div className="mt-4">
                <h6 className="fw-bold text-secondary">
                  {docType} Document Details:
                </h6>
                <Table bordered responsive size="sm">
                  <tbody>
                    {Object.entries(doc).map(([key, val]) => (
                      <tr key={key}>
                        <th
                          className="text-capitalize bg-light"
                          style={{ width: "40%" }}
                        >
                          {key}
                        </th>
                        <td>{String(val)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            )}
          </CardBody>
        </Card>
      </Container>
    </Base>
  );
};

export default GetDocumentByTypePage;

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
} from "reactstrap";
import Base from "../components/Base";
import { uploadAllDocuments } from "../services/imageService"; // Fixed import path

const UploadPage = () => {
  const [files, setFiles] = useState({
    aadhar: null,
    pan: null,
    license: null,
  });

  const [customerId, setCustomerId] = useState("");
  const [msg, setMsg] = useState({ text: "", color: "" });
  const [loading, setLoading] = useState(false);
  const [uploadedIds, setUploadedIds] = useState({});

  const handleFileChange = (e, docType) => {
    const selectedFile = e.target.files[0];

    // Optional: Add file validation
    if (selectedFile) {
      // Check file size (e.g., max 5MB)
      if (selectedFile.size > 5 * 1024 * 1024) {
        setMsg({
          text: `${docType} file size should be less than 5MB`,
          color: "warning",
        });
        e.target.value = null; // Clear the file input
        return;
      }

      // Check file type
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/jpg",
        "application/pdf",
      ];
      if (!allowedTypes.includes(selectedFile.type)) {
        setMsg({
          text: `${docType} must be JPEG, PNG, or PDF`,
          color: "warning",
        });
        e.target.value = null; // Clear the file input
        return;
      }
    }

    setFiles({ ...files, [docType]: selectedFile });
    // Clear any previous messages when user selects a file
    setMsg({ text: "", color: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!customerId) {
      setMsg({ text: "Please enter a Customer ID.", color: "warning" });
      return;
    }

    if (!files.aadhar && !files.pan && !files.license) {
      setMsg({
        text: "Please select at least one document to upload.",
        color: "warning",
      });
      return;
    }

    setLoading(true);
    setMsg({ text: "", color: "" });
    setUploadedIds({}); // Clear previous uploaded IDs

    try {
      // Parse customerId to integer
      const customerIdInt = parseInt(customerId, 10);

      if (isNaN(customerIdInt)) {
        throw new Error("Invalid Customer ID");
      }

      // Calls uploadDocument() once per file internally
      const results = await uploadAllDocuments(customerIdInt, files);

      // Collect returned document IDs
      const ids = {};
      if (results.aadhar) {
        ids.aadhar = results.aadhar.data.data;
      }
      if (results.pan) {
        ids.pan = results.pan.data.data;
      }
      if (results.license) {
        ids.license = results.license.data.data;
      }

      setUploadedIds(ids);
      setMsg({
        text: "Documents uploaded successfully!",
        color: "success",
      });

      // Optional: Reset file inputs after successful upload
      setFiles({
        aadhar: null,
        pan: null,
        license: null,
      });

      // Reset file input elements
      document.querySelectorAll('input[type="file"]').forEach((input) => {
        input.value = "";
      });
    } catch (error) {
      console.error("Upload error:", error);

      let errMsg = "Upload failed. Please try again.";

      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        errMsg =
          error.response.data?.message ||
          error.response.data?.error ||
          `Server error: ${error.response.status}`;
      } else if (error.request) {
        // The request was made but no response was received
        errMsg =
          "No response from server. Please check if the server is running.";
      } else if (error.message) {
        // Something happened in setting up the request that triggered an Error
        errMsg = error.message;
      }

      setMsg({ text: errMsg, color: "danger" });
    } finally {
      setLoading(false);
    }
  };

  // Helper function to get file name display
  const getFileName = (docType) => {
    return files[docType] ? files[docType].name : "";
  };

  return (
    <Base>
      <Container className="py-5" style={{ maxWidth: "600px" }}>
        <Card className="shadow border-0">
          <CardBody className="p-4">
            <h3 className="text-center text-info fw-bold mb-4">
              KYC Document Upload
            </h3>

            {msg.text && (
              <Alert
                color={msg.color}
                toggle={() => setMsg({ text: "", color: "" })}
              >
                {msg.text}
              </Alert>
            )}

            {/* Show returned doc IDs after upload */}
            {Object.keys(uploadedIds).length > 0 && (
              <Alert color="info" className="mt-3">
                <strong>✅ Documents Saved Successfully!</strong>
                <hr className="my-2" />
                <strong>Document IDs:</strong>
                <br />
                {uploadedIds.aadhar && (
                  <div className="mt-1">
                    <strong>Aadhar:</strong> {uploadedIds.aadhar}
                  </div>
                )}
                {uploadedIds.pan && (
                  <div className="mt-1">
                    <strong>PAN:</strong> {uploadedIds.pan}
                  </div>
                )}
                {uploadedIds.license && (
                  <div className="mt-1">
                    <strong>License:</strong> {uploadedIds.license}
                  </div>
                )}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label className="fw-bold">
                  Customer ID <span className="text-danger">*</span>
                </Label>
                <Input
                  type="number"
                  placeholder="Enter Customer ID"
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                  required
                  min="1"
                  disabled={loading}
                />
              </FormGroup>

              <hr className="my-4" />

              <FormGroup>
                <Label className="fw-bold">Aadhar Card</Label>
                <Input
                  type="file"
                  onChange={(e) => handleFileChange(e, "aadhar")}
                  disabled={loading}
                  accept=".jpg,.jpeg,.png,.pdf"
                />
                {getFileName("aadhar") && (
                  <small className="text-muted">
                    Selected: {getFileName("aadhar")}
                  </small>
                )}
              </FormGroup>

              <FormGroup className="mt-3">
                <Label className="fw-bold">PAN Card</Label>
                <Input
                  type="file"
                  onChange={(e) => handleFileChange(e, "pan")}
                  disabled={loading}
                  accept=".jpg,.jpeg,.png,.pdf"
                />
                {getFileName("pan") && (
                  <small className="text-muted">
                    Selected: {getFileName("pan")}
                  </small>
                )}
              </FormGroup>

              <FormGroup className="mt-3">
                <Label className="fw-bold">Driving License</Label>
                <Input
                  type="file"
                  onChange={(e) => handleFileChange(e, "license")}
                  disabled={loading}
                  accept=".jpg,.jpeg,.png,.pdf"
                />
                {getFileName("license") && (
                  <small className="text-muted">
                    Selected: {getFileName("license")}
                  </small>
                )}
              </FormGroup>

              <Button
                color="info"
                block
                className="mt-4 shadow-sm"
                disabled={loading}
                style={{ padding: "12px" }}
              >
                {loading ? (
                  <>
                    <Spinner size="sm" className="me-2" />
                    Uploading Documents...
                  </>
                ) : (
                  "Upload Documents"
                )}
              </Button>
            </Form>
          </CardBody>
        </Card>
      </Container>
    </Base>
  );
};

export default UploadPage;

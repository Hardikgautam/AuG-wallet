import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Input,
  Button,
  Spinner,
  Badge,
} from "reactstrap";
import {
  MdChat,
  MdAutoAwesome,
  MdContentCopy,
  MdDeleteSweep,
} from "react-icons/md";
import Base from "../components/Base";
// 1. Import your axios service
import { getAIResponse } from "../services/aiService";

const AiAssistant = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // 2. Updated handleAskAI to be ASYNC
  const handleAskAI = async () => {
    if (!question.trim()) return;

    setIsLoading(true);
    setAnswer("");

    try {
      // 3. Call your Spring Boot API
      // We pass 'question' which matches the 'query' key in your axios service
      const response = await getAIResponse(question);

      // 4. Update the state with the actual AI response
      // axios returns the backend string in response.data
      setAnswer(response.data);
    } catch (error) {
      console.error("AI Error:", error);
      setAnswer(
        "❌ Failed to connect to AUG-AI. Please ensure Spring Boot (Port 9981) and Ollama are running.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const clearCanvas = () => {
    setQuestion("");
    setAnswer("");
  };

  return (
    <Base>
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={9}>
            <div className="text-center mb-5">
              <h2 className="display-5 fw-bold text-primary">
                <MdAutoAwesome className="text-warning me-2" />
                AUG-AI Assistant
              </h2>
              <p className="text-muted">
                Local AI Intelligence Powered by MyWallet
              </p>
            </div>

            <Card className="shadow-lg border-0 rounded-4 mb-4">
              <CardBody className="p-4">
                <div className="d-flex align-items-center mb-3">
                  <Badge color="primary" pill className="me-2">
                    Step 1
                  </Badge>
                  <h5 className="mb-0">Ask your question</h5>
                </div>
                <Input
                  type="textarea"
                  rows="3"
                  placeholder="e.g. Write a summary of my account transactions..."
                  className="form-control-lg border-2 shadow-sm mb-3"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  style={{ borderRadius: "15px", resize: "none" }}
                  // 5. Allow "Enter" key to send message
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleAskAI();
                    }
                  }}
                />
                <div className="d-flex justify-content-between">
                  <Button
                    color="light"
                    onClick={clearCanvas}
                    className="rounded-pill px-4"
                  >
                    <MdDeleteSweep size={20} className="me-1" /> Clear
                  </Button>
                  <Button
                    color="primary"
                    size="lg"
                    onClick={handleAskAI}
                    disabled={isLoading || !question.trim()}
                    className="rounded-pill px-5 shadow"
                  >
                    {isLoading ? (
                      <Spinner size="sm" />
                    ) : (
                      <>
                        <MdChat className="me-2" /> Ask AUG-AI
                      </>
                    )}
                  </Button>
                </div>
              </CardBody>
            </Card>

            {(answer || isLoading) && (
              <Card className="border-0 rounded-4 overflow-hidden shadow-lg animate__animated animate__fadeIn">
                <div className="bg-dark text-white p-3 d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <div
                      className="bg-success rounded-circle me-2"
                      style={{ width: "10px", height: "10px" }}
                    ></div>
                    <span className="small fw-bold text-uppercase">
                      AI Response
                    </span>
                  </div>
                  <Button
                    color="link"
                    className="text-white p-0"
                    onClick={() => navigator.clipboard.writeText(answer)}
                  >
                    <MdContentCopy size={18} />
                  </Button>
                </div>
                <CardBody
                  className="bg-white p-4"
                  style={{ minHeight: "150px" }}
                >
                  {isLoading ? (
                    <div className="text-center py-4">
                      <Spinner color="primary" type="grow" />
                      <p className="mt-2 text-muted">AUG-Ai is thinking...</p>
                    </div>
                  ) : (
                    <div
                      style={{
                        whiteSpace: "pre-wrap",
                        fontSize: "1.1rem",
                        lineHeight: "1.6",
                        color: "#333",
                      }}
                    >
                      {answer}
                    </div>
                  )}
                </CardBody>
                <div className="bg-light p-2 text-center">
                  <small className="text-muted">
                    Generated by Ollama &bull; 2026
                  </small>
                </div>
              </Card>
            )}
          </Col>
        </Row>
      </Container>
    </Base>
  );
};

export default AiAssistant;

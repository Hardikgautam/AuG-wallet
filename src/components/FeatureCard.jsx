import React from "react";
import { Card, CardBody, Button } from "reactstrap";
import { useNavigate } from "react-router-dom";

const FeatureCard = ({ title, icon: Icon, path, color }) => {
  const navigate = useNavigate();

  return (
    <Card
      className="text-center shadow-sm p-3"
      style={{ cursor: "pointer", borderRadius: "15px" }}
      onClick={() => navigate(path)}
    >
      <CardBody>
        <Icon size={40} className={`text-${color} mb-3`} />
        <h5>{title}</h5>
        <Button color={color} size="sm" className="mt-2">
          Open
        </Button>
      </CardBody>
    </Card>
  );
};

export default FeatureCard;

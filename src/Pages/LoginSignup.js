import React, { useState } from "react";
import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import NavMenu from "../Components/Navbar/NavMenu";
import "./Pages.css";

const LoginSignup = () => {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div>
      <NavMenu />
      <main className="auth-page">
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} md={7} lg={5} xl={4}>
              <Card className="auth-card">
                <Card.Body>
                  <Link to="/" className="auth-back">← Back to shop</Link>
                  <p className="auth-eyebrow">{mode === "login" ? "Welcome back" : "Join NewShop"}</p>
                  <h1>{mode === "login" ? "Login" : "Create account"}</h1>
                  <Form onSubmit={handleSubmit}>
                    {mode === "signup" && (
                      <Form.Group controlId="formBasicName" className="mb-3">
                        <Form.Label>Full name</Form.Label>
                        <Form.Control type="text" placeholder="Your name" required />
                      </Form.Group>
                    )}
                    <Form.Group controlId="formBasicEmail" className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                      />
                    </Form.Group>
                    <Form.Group controlId="formBasicPassword">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        placeholder="At least 8 characters"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                      />
                    </Form.Group>
                    <Button type="submit" className="auth-submit">
                      {mode === "login" ? "Login" : "Create account"}
                    </Button>
                  </Form>
                  <p className="auth-switch">
                    {mode === "login" ? "New to NewShop? " : "Already have an account? "}
                    <button type="button" onClick={() => setMode(mode === "login" ? "signup" : "login")}>
                      {mode === "login" ? "Create account" : "Login"}
                    </button>
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </main>
    </div>
  );
};

export default LoginSignup;

import React from "react";
import { Navbar, Container, Nav, Card, Button } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">

        {/* Navbar */}
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand href="#">My Checkpoint</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">About</Nav.Link>
              <Nav.Link href="#">Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* Heading */}
        <Container className="mt-4">
          <h1 className="text-center mb-4">Welcome to My React App</h1>

          {/* Cards */}
          <div className="d-flex justify-content-around">

            <Card style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>Card 1</Card.Title>
                <Card.Text>
                  This is the first card.
                </Card.Text>
                <Button variant="primary">Read More</Button>
              </Card.Body>
            </Card>

            <Card style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>Card 2</Card.Title>
                <Card.Text>
                  This is the second card.
                </Card.Text>
                <Button variant="primary">Read More</Button>
              </Card.Body>
            </Card>

            <Card style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>Card 3</Card.Title>
                <Card.Text>
                  This is the third card.
                </Card.Text>
                <Button variant="primary">Read More</Button>
              </Card.Body>
            </Card>

          </div>
        </Container>

      </div>
    </>
  );
}

export default App;
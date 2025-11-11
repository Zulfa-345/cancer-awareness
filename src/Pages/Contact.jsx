import React from "react"
import { Container,Button,Form, Card } from "react-bootstrap"

const Contact=()=>{
 return(
    <Container className="contact-section mt-5">
        <Card className="contact-card">
        <Card.Body>
       <h2 className="contact-title">Contact Us</h2>
       
       <Form>
          <Form.Group className="mb-3" controlId="formName">
             <Form.Label className="form-label">Name</Form.Label>
             <Form.Control className="form-control" type="text" placeholder="Enter your name"/>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formEmail">
             <Form.Label className="form-label">Email</Form.Label>
             <Form.Control className="form-control" type="email" placeholder="Enter your email"/>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formMessage">
            <Form.Label className="form-label">Message</Form.Label>
            <Form.Control className="form-control" as="textarea" rows={3} placeholder="Enter your message"/>
          </Form.Group>

          <Button className="btn-awareness" variant="primary" type="submit">Submit</Button>
       </Form>
       </Card.Body>
       </Card>
    </Container> 
)
}
export default Contact
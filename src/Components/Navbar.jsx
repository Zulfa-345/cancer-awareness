import React from "react"
import { Navbar,Nav,Container } from "react-bootstrap"
import { Link } from "react-router-dom"
import "./Navbar.css"
const Navigation=()=>{
    return ( 
    <Navbar className="navStyle" bg="info" data-bs-theme="dark" expand="md" sticky="top">
        <Container>
            <Navbar.Brand as={Link} to="/">Cancer Awareness</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav"/>
            <Navbar.Collapse id="basic-navbar-nav"/>
               <Nav className="ms-auto">
                   <Nav.Link as={Link} to="">Home</Nav.Link>
                   <Nav.Link as={Link} to="/About">About</Nav.Link>
                   <Nav.Link as={Link} to="/Contact">Contact</Nav.Link>               
               </Nav>
        </Container>     
    </Navbar>
    )
}
export default Navigation
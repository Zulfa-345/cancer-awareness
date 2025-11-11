import React from "react"
import { Container,Button,Row,Col,Image } from "react-bootstrap"
import Quotes from "../Components/Quotes"
import banner from "../assets/OIP.webp"
const Home=()=>{
return(
    <>
    <Container className="main mt-5 text-center">
        <Row className="align-items-center">
            <Col md={6} sm={12} className="text-center mb-4 mb-md-0">
        <Image src={banner} alt="Cancer banner" className="banner-img" fluid rounded/>
           </Col>
           <Col md={6} sm={12} className="text-center text-md-start">
       <h2> 🎗 Cancer Awareness & Support</h2>
       <p>We provide information, resources and community support for those affected by Cancer</p>
       <Button className="btn-awareness" variant="primary">Learn More</Button>
           </Col>   
           </Row>
    </Container>
    <Quotes/>
    </>
)
}
export default Home
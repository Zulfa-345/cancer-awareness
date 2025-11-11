import { useState,useEffect } from "react"
import React from "react"
import { Card,Button, Container } from "react-bootstrap"

const Quotes=()=>{
     const [quote,setQuote]=useState("")

     const fetchQuote=async()=>{
        try{
            const res=await fetch("")
            const data=await res.json()
            setQuote(data.content)
           }
        catch(err){
            setQuote("Failed to fetch quote")
                  }
          }

          useEffect(()=>{fetchQuote(),[]})
          return(
            <Container className="quote-section mt-0">
            <Card className="quote-card mt-1 text-center">
                <Card.Body>
                    <Card.Text className="quote-text">{quote}</Card.Text>
                    <Button className="btn-awareness" variant="success" onClick={fetchQuote}>New Quote</Button>
                </Card.Body>
            </Card>
            </Container>
          )
}
export default Quotes
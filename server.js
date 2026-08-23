import express from "express";

const app = express();
const port = 2222;

app.get("/home", (req, res) => {
  res.send("Welcome to the home page");  
});

app.get("/contact-us", (req, res) => {
    res.send("Contact us")
})

app.get("/about", (req, res) => {
    res.send("about us")
})

app.listen(port, () => { 
    console.log (`Server is running on port ${port}`)
});
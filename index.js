import express from "express"; //importing express module
const app = express(); //creating an instance of express

const port = 5555; //defining the port number

const students = [
    {id : 1, name : "Ojelade Omotoyosi", age: 20, course: "Computer Science"},
    {id : 2, name : "John Doe", age: 22, course: "Mathematics"},
    {id : 3, name : "Jane Smith", age: 21, course: "Physics"},
    {id : 4, name : "Michael Johnson", age: 23, course: "Chemistry"},
]

app.get("/students/:name", (req, res) => {
    //const studentId = parseInt(req.params.id);
    const student = students.find(s => s.name === req.params.name);
if (student) {
    res.status(200).json({
        message: "Student found",
        data: student
    });
} else {
    res.status(404).json({
        message: "Student not found"
    });
}

});

app.get("/", (req, res) => {
    res.send("Hello World");
});

app.get('/test', (req, res) => {
  res.send('Welcome to my home page - Ojelade Omotoyosi');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


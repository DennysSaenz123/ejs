import express from "express";

const app = express();

//Set view engine
app.set("view engine", "ejs");

const PORT = 3002;

app.get('/', (req, res) => {
    let user ={
        name : "Iquer",
        color: "red",
        food: "pizza",
        grade: 2.5,
        age: 21,
        hobbies: ["soccer", "tennis", "gym"],
        pets: ["dog", "cat", "hamster"]
    }
    res.render(`home`, { user });
});

app.listen(PORT, () => {
    console.log(`Servere running on port http://localhost:${PORT}`);
})
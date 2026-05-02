const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

const FILE = "data.json";


function readData() {
  const data = fs.readFileSync(FILE);
  return JSON.parse(data);
}


function writeData(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

app.get("/users", (req, res) => {
  const users = readData();
  res.json(users);
});


app.post("/users", (req, res) => {
  const users = readData();
  const newUser = { id: Date.now(), ...req.body };

  users.push(newUser);
  writeData(users);

  res.json(newUser);
});


app.put("/users/:id", (req, res) => {
  let users = readData();
  const id = parseInt(req.params.id);

  users = users.map(user =>
    user.id === id ? { id, ...req.body } : user
  );

  writeData(users);
  res.json({ message: "User replaced" });
});


app.patch("/users/:id", (req, res) => {
  let users = readData();
  const id = parseInt(req.params.id);

  users = users.map(user =>
    user.id === id ? { ...user, ...req.body } : user
  );

  writeData(users);
  res.json({ message: "User updated" });
});


app.delete("/users/:id", (req, res) => {
  let users = readData();
  const id = parseInt(req.params.id);

  users = users.filter(user => user.id !== id);

  writeData(users);
  res.json({ message: "User deleted" });
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});






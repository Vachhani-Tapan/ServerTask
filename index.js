const express = require("express");
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors());

const users = [
    { uid: 1, att: '70', name: "Arjun", total_sub: 14, bonus: '20' },
    { uid: 2, att: '80', name: "Priyesha", total_sub: 25, bonus: '35' },
    { uid: 3, att: '90', name: "kahan", total_sub: 10, bonus: '40' }
];

app.get("/", (req, res) => {
  res.status(200).json(users);
});
app.get("/users/:uid", (req, res) => {
  const userId = Number(req.params.uid);
  const user = users.find(u => u.uid === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});
app.post("/users", (req, res) => {
  const newUser = {
    uid: users.length + 1,
    att: req.body.att,
    name: req.body.name,
    total_sub: req.body.total_sub,
    bonus: req.body.bonus,
  };

  users.push(newUser);

  res.status(201).json({
    message: "User created",
    user: newUser
  });
});
app.put("/user/:uid", (req, res) => {
  const userId = Number(req.params.uid);
  const index = users.findIndex(u => u.uid === userId);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users[index] = {
    uid: userId,
    att: req.body.att,
    name: req.body.name,
    total_sub: req.body.total_sub,
    bonus: req.body.bonus,
  };

  res.status(200).json({
    message: "User replaced",
    user: users[index]
  });
});
app.delete("/users/:uid", (req, res) => {
  const userId = Number(req.params.uid);
  const index = users.findIndex(u => u.uid === userId);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(index, 1);

  res.status(204).end();
});
app.patch("/users/:uid", (req, res) => {
  const userId = Number(req.params.uid);
  const user = users.find(u => u.uid === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (req.body.uid) user.uid = req.body.uid;
  if (req.body.att) user.att = req.body.att;
  if (req.body.name) user.name = req.body.name;
  if (req.body.total_sub) user.total_sub = req.body.total_sub;
  if (req.body.bonus) user.bonus = req.body.bonus;

  res.status(200).json({
    message: "User updated",
    user
  });
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});
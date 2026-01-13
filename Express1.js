const express = require("express");
const app = express();

app.use(express.json());

const port = 3000;
app.listen(port, () => {
  console.log(`The port we are using is ${port}`);
});

let users = [
  { id: 1, name: "Ruthvik" },
  { id: 2, name: "Siddhu" },
  { id: 3, name: "Tanmmay" },
  { id: 4, name: "Greeshma" },
  { id: 5, name: "Rahil" },
  { id: 6, name: "Gopi" },
  { id: 7, name: "Malli" },
  { id: 8, name: "Famim" }
];

app.get("/", (req, res) => {
  res.send("Hello world");
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

app.post("/users", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }

  const newUser = {
    id: users.length + 1,
    name
  };

  users.push(newUser);

  res.status(201).json({
    message: "User created successfully",
    user: newUser
  });
});

app.put("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name } = req.body;

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }

  user.name = name;

  res.json({
    message: "User updated successfully",
    user
  });
});
app.delete("/users/:id",(req,res)=>{
    const id=parseInt(req.params.id)
    const index=users.findIndex(u=>u.id===id)
    if(index===-1){
        return res.status(404).json({message:"User not found"})
    }
    const deletedUser=users.splice(index,1)
    res.json({
        message:"User has been deleted",
        user:deletedUser[0]
    })
})

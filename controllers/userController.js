import users from "../data/users.js";

export function getAllUsers(req, res) {
  const { minScore } = req.query;
  if (minScore) {
    const filtered = users.filter(u => u.score >= parseInt(minScore));
    return res.json(filtered);
  }
  res.json(users);
}

export function getUserById(req, res) {
  const user = users.find(u => u.id == req.params.id);
  if (user) res.json(user);
  else res.status(404).json({ msg: "User not found" });
}

export function createUser(req, res) {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: "Username required" });

  const newUser = {
    id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
    username,
    score: 0
  };
  users.push(newUser);

  if (req.headers["content-type"] === "application/x-www-form-urlencoded") {
    return res.redirect("/play");
  }

  res.status(201).json(newUser);
};

export function updateUser(req, res) {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });

  if (req.body.username) user.username = req.body.username;
  if (req.body.score !== undefined) user.score = req.body.score;

  res.json({ message: "User updated", user });
}
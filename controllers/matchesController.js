import matches from "../data/matches.js";

export function getMatches(req, res) {
    res.json(matches)
}

export function deleteMatch(req, res) {
  const index = matches.findIndex(m => m.id == req.params.id);
  
  if (index !== -1) {
    const deletedMatch = matches.splice(index, 1);
    res.json({ message: "Match deleted", deletedMatch });
  } else {
    res.status(404).json({ error: "Match not found" });
  }
}
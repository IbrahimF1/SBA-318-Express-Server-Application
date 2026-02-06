import moves from "../data/moves.js";

export function getMoves(req, res) {
    res.json(moves)
}
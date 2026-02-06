import error from '../utilities/error.js'

export function logReq(req, res, next) {
  console.log(`Method: ${req.method} -- URL: ${req.url}`);
  next();
};

export function checkKey(req, res, next) {
  const key = req.query.key;
  if (key === "play") {
    next();
  } else {
    next(error(401, "Missing or wrong key. Use ?key=play"));
  }
}

export function globalErr(err, req, res, next) {
  const status = err.status || 500;
  res.status(status).json({ error: err.message });
}
/**
 * Validates the x-internal-secret header.
 * Used for Next.js API routes → Express calls to prevent direct public access.
 */
function internalKeyMiddleware(req, res, next) {
  const key = process.env.INTERNAL_API_SECRET
  if (!key) return next() // not configured — skip check in dev

  const provided = req.headers['x-internal-secret']
  if (!provided || provided !== key) {
    return res.status(403).json({ error: 'Forbidden' })
  }
  next()
}

module.exports = internalKeyMiddleware

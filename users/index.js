import express from 'express';
const router = express.Router();

// Middleware to require authentication
function requireAuth(req, res, next) {
  const { token } = req.headers;
  if (!token) return res.status(401).json({ error: 'No token provided' });
  const supabase = req.app.get('supabase');
  supabase.auth.getUser(token).then(({ data, error }) => {
    if (error || !data.user) return res.status(401).json({ error: 'Invalid token' });
    req.user = data.user;
    next();
  });
}

// Get current user profile
router.get('/me', requireAuth, async (req, res) => {
  res.json({ user: req.user });
});

// Example: Update user profile (add your own fields)
router.put('/me', requireAuth, async (req, res) => {
  // Example: update user metadata in Supabase
  const supabase = req.app.get('supabase');
  const { data, error } = await supabase.auth.updateUser({
    data: req.body // expects { key: value } pairs for user metadata
  }, { access_token: req.headers.token });
  if (error) return res.status(400).json({ error: error.message });
  res.json({ user: data.user });
});

export default router;

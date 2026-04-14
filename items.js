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

// Get all items (only for authenticated users)
router.get('/', requireAuth, async (req, res) => {
  const supabase = req.app.get('supabase');
  const { data, error } = await supabase
    .from('items')
    .select('*')
    .eq('owner', req.user.id);
  if (error) return res.status(400).json({ error: error.message });
  res.json({ items: data });
});

// Create a new item
router.post('/', requireAuth, async (req, res) => {
  const { name } = req.body;
  const supabase = req.app.get('supabase');
  const { data, error } = await supabase
    .from('items')
    .insert([{ name, owner: req.user.id }])
    .select()
    .single();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json({ item: data });
});

// Update an item (only owner)
router.put('/:id', requireAuth, async (req, res) => {
  const supabase = req.app.get('supabase');
  // Check ownership
  const { data: item, error: fetchError } = await supabase
    .from('items')
    .select('*')
    .eq('id', req.params.id)
    .eq('owner', req.user.id)
    .single();
  if (fetchError || !item) return res.status(404).json({ error: 'Item not found or forbidden' });
  const { data, error } = await supabase
    .from('items')
    .update({ name: req.body.name })
    .eq('id', req.params.id)
    .eq('owner', req.user.id)
    .select()
    .single();
  if (error) return res.status(400).json({ error: error.message });
  res.json({ item: data });
});

// Delete an item (only owner)
router.delete('/:id', requireAuth, async (req, res) => {
  const supabase = req.app.get('supabase');
  // Check ownership
  const { data: item, error: fetchError } = await supabase
    .from('items')
    .select('*')
    .eq('id', req.params.id)
    .eq('owner', req.user.id)
    .single();
  if (fetchError || !item) return res.status(404).json({ error: 'Item not found or forbidden' });
  const { data, error } = await supabase
    .from('items')
    .delete()
    .eq('id', req.params.id)
    .eq('owner', req.user.id)
    .select()
    .single();
  if (error) return res.status(400).json({ error: error.message });
  res.json({ deleted: data });
});

export default router;

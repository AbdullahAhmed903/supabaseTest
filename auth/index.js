import express from 'express';
const router = express.Router();






// Email confirmation endpoint
// Expects: GET /auth/confirm?token=...&type=email&email=...
// Redirects to https://tensorik-webapp.vercel.app/ on success
router.get('/confirm', async (req, res) => {
  const { email, token, type } = req.query;
  const supabase = req.app.get('supabase');
  
  if (type !== 'email') {
    return res.redirect(`https://tensorik-webapp.vercel.app/?error=${encodeURIComponent('Invalid confirmation type')}`);
  }
  
  // Supabase JS v2 uses verifyOtp for email confirmation
  const { data, error } = await supabase.auth.verifyOtp({
    email,
    token,
    type: 'email'
  });
  
  if (error) {
    return res.redirect(`https://tensorik-webapp.vercel.app/?error=${encodeURIComponent(error.message)}`);
  }
  
  res.redirect('https://tensorik-webapp.vercel.app/');
});

export default router;

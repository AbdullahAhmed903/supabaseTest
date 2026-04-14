// user-controller.js
// Controller for user-related operations

// Complete user profile controller
export const completeProfile = async (req, res) => {
  try {
        const {id}=req.user
        console.log(id);
        
            
    const supabase = req.app.get('supabase');

    // Get user from token
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    if (userError || !userData.user) return res.status(401).json({ error: 'Invalid token' });

    // Update user profile (metadata)
    const { data, error } = await supabase.auth.updateUser({
      data: req.body // expects { key: value } pairs for user metadata
    }, { access_token: token });
    if (error) return res.status(400).json({ error: error.message });
    res.json({ user: data.user, message: 'Profile completed successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

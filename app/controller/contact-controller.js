import supabase from '../../config/supabase-config.js';

const submitContact = async (req, res) => {
  try {
    const { name, email, type, phone, message } = req.body;

    // Validation
    if (!name || !email || !type || !message) {
      return res.status(400).json({ error: 'Missing required fields: name, email, type, message' });
    }

    const { data, error } = await supabase
      .from('contact_submissions')
      .insert([{ name, email, type, phone, message }])
      .select('id')
      .single();

    if (error) {
      console.error('Contact submission error:', error);
      return res.status(400).json({ error: error.message });
    }

    res.status(201).json({ 
      message: 'Contact submission received successfully!', 
      id: data.id 
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export { submitContact };

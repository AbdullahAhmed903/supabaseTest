



const regitser=async(req,res)=>{
    try {
        const supabase = req.app.get('supabase');
    const {email,password,userName}=req.body
    const {data,error}=await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: "https://tensorik-webapp.vercel.app/login",
        data: {
            displayName:userName,
            role:"user"
        }
    }
    })
    if (error) return res.status(400).json({ error: error.message });
    res.status(201).json({ message:"User registered successfully ,Check your Email" });
    } catch (error) {
        
        res.status(500).json({ error: 'Internal server error' });
    }
}




const login = async (req, res) => {
  try {
    const supabase = req.app.get('supabase');
    const { email, password } = req.body;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.status(200).json({
      session: data.session,
      message: "User login successfully",
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};














// Social login handlers
const loginWithProvider = (provider) => async (req, res) => {
  try {    
    const supabase = req.app.get('supabase');
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: "https://tensorik-webapp.vercel.app/"
      },
    });
    if (error) {
      return res.status(400).json({ error: error.message });
    }
    res.status(200).json({ url: data.url });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const loginWithGoogle = loginWithProvider('google');
const loginWithGithub = loginWithProvider('github');
const loginWithLinkedin = loginWithProvider('linkedin_oidc');

export { regitser, login, loginWithGoogle, loginWithGithub, loginWithLinkedin };
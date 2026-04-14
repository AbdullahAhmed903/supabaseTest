export const auth = () => {
  return async (req, res, next) => {
    try {
      const authHeader = req.headers['authorization']

      if (!authHeader?.startsWith('Tensorik__')) {
        return res.status(401).json({ message: 'Unauthorized' })
      }

      const token = authHeader.split('Tensorik__')[1]
      if (!token) {
        return res.status(401).json({ message: 'Unauthorized' })
      }

      const supabase = req.app.get('supabase')
      const { data, error } = await supabase.auth.getUser(token)

      if (error || !data.user) {
        return res.status(401).json({ message: 'Unauthorized' })
      }
      console.log(data.user);
      
      req.user = data?.user
      next()
    } catch (err) {
      return res.status(401).json({ message: 'Unauthorized', error: err.message })
    }
  }
}

import express from 'express';
import dotenv from 'dotenv';
import usersRoutes from './users/index.js';
import userRouter from './app/route/user-router.js';
import itemsRoutes from './items.js';
import supabase from './config/supabase-config.js';
import authRouter from './app/route/auth-router.js';
import contactRouter from './app/route/contact-router.js';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();


const app = express();
app.use(express.json());

app.set('supabase', supabase);

// Serve frontend static files
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, 'frontend')));

app.use('/auth', authRouter);
app.use('/users', usersRoutes);
app.use('/user', userRouter); // for /user/complete-profile
app.use('/items', itemsRoutes);
app.use('/contact', contactRouter);


// Serve a static HTML page for OAuth callback
app.get('/auth/callback', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'oauth-success.html'));
});

app.get('/', (req, res) => {
  res.send('Welcome to the Superbase Express Auth API!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Frontend available at http://localhost:${PORT}/social-login-test.html`);
});

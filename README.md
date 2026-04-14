# Superbase Express Auth Project

This project is a Node.js application using Express and Supabase, featuring a modular authentication system.

## Features
- Express server setup
- Supabase integration
- Authentication module (register, login, session management)
- Social login (Google, GitHub, LinkedIn)
## API Endpoints

### Auth

- `POST /auth/register` — Register with email/password
- `POST /auth/login` — Login with email/password
- `POST /auth/login/google` — Login with Google (returns OAuth URL)
- `POST /auth/login/github` — Login with GitHub (returns OAuth URL)
- `POST /auth/login/linkedin` — Login with LinkedIn (returns OAuth URL)

For social login, send a POST request (optionally with `{ "redirectTo": "<your-redirect-url>" }` in the body) and use the returned `url` to redirect the user to the provider's login page.

## Getting Started

1. Install dependencies:
   ```sh
   npm install
   ```
2. Set up your Supabase project and obtain your API keys.
3. Create a `.env` file with your Supabase credentials:
   ```env
   SUPABASE_URL=your-supabase-url
   SUPABASE_KEY=your-supabase-key
   ```
4. Start the server:
   ```sh
   npm start
   ```

## Project Structure
- `index.js`: Entry point
- `auth/`: Authentication module
- `.env`: Environment variables

---
Replace placeholder values with your actual Supabase credentials.

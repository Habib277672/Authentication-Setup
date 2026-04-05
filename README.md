🔐 Authentication Setup (Supabase)

A complete authentication system built using Supabase, providing secure and modern user authentication flows including email/password login, Google OAuth, password recovery, and user account management.

🚀 Features : 
Sign Up with Email & Password
Sign In with Email & Password
Google OAuth Authentication
Forgot Password (Password Reset via Email)
Update Password
Secure session handling with Supabase Auth

🛠️ Tech Stack : 
Frontend: React JS and Tailwind CSS.
Backend/Auth: Supabase
Authentication: Supabase Auth (JWT-based)

Setup & Installation : 

1 : Clone the Repository
git clone https://github.com/Habib277672/Authentication-Setup.git
cd Authentication-Setup

2 : Setup Supabase Project
Go to https://supabase.com/
Create a new project
Navigate to:
Project Settings → API
Copy:
SUPABASE_URL
SUPABASE_ANON_KEY


3 : Configure Environment

In your JavaScript file, replace with your credentials:

const supabaseUrl = "YOUR_SUPABASE_URL";
const supabaseKey = "YOUR_SUPABASE_ANON_KEY";

const supabase = supabase.createClient(supabaseUrl, supabaseKey);

4 : Enable Google OAuth
Go to Supabase Dashboard
Navigate to Authentication → Providers → Google
Enable Google provider
Add your Google Client ID & Secret

Set redirect URL:
http://localhost:3000/

🔄 Authentication Flow
🧾 Sign Up
User registers using email & password
Supabase handles user creation

🔑 Sign In
User logs in using credentials
Session is created using JWT

🌐 Google OAuth
User logs in via Google
Supabase manages OAuth flow

🔁 Forgot Password
User requests password reset
Email with reset link is sent

🔄 Update Password
User updates password via reset link

🤝 Contributing
Contributions are welcome! Feel free to fork the repo and submit a pull request.

📄 License
This project is open-source and available under the MIT License.

👨‍💻 Author
Habib Ur Rehman
Frontend Developer | Helping brands & freelancers grow online 🚀

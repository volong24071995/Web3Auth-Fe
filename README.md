Web3Auth Vite Demo
==================

How to run:

1. Use Node.js 20.x (recommended). If you have nvm-windows, run:
   nvm install 20
   nvm use 20

2. Unzip the project, then in the project folder:
   npm install
   npm run dev

3. Open http://localhost:5173 in your browser.
4. Select chain, click Login, pick a provider (e.g. Google) and you'll see user info printed.

Notes:
- This demo uses the Web3Auth devnet client id (public test id) for quick testing only.
- For production, create your own project at dashboard.web3auth.io and replace CLIENT_ID in src/main.js.

# Jaan Brigith Portfolio

React/Vite portfolio with a working Resend-powered contact form.

## 1. Create a Resend account

1. Sign up at https://resend.com.
2. Open **API Keys** and create a new key.
3. Copy the key. It starts with `re_`.

## 2. Configure the email environment

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Set these values:

```env
RESEND_API_KEY=re_your_api_key
CONTACT_FROM_EMAIL=onboarding@resend.dev
CONTACT_TO_EMAIL=jaanbrigithjb@gmail.com
```

- `RESEND_API_KEY` is kept on the server and must never be added to `VITE_` variables.
- `CONTACT_TO_EMAIL` receives messages.
- `onboarding@resend.dev` is for Resend testing. In test mode, Resend can only deliver to the email address registered to your Resend account.
- For production, verify a domain in Resend and use a sender address on that domain, such as `contact@yourdomain.com`.

## 3. Run locally

Install dependencies:

```bash
npm install
```

Start Vercel's local server so the `/api/contact` serverless function works:

```bash
npm run dev:vercel
```

Open the local URL printed by Vercel, usually `http://localhost:3000`.

Do not use only `npm run dev` to test email sending, because a normal Vite server does not execute the `/api/contact` function.

## 4. Test the form

1. Open the Contact section.
2. Enter your name, email, subject, and message.
3. Submit the form.
4. A success state appears after Resend accepts the message.
5. Check Resend's Activity page and `CONTACT_TO_EMAIL` for delivery.

## 5. Deploy to Vercel

### Option A: Vercel Dashboard

1. Import this repository in https://vercel.com/new.
2. Open **Project Settings > Environment Variables**.
3. Add:
   - `RESEND_API_KEY`
   - `CONTACT_FROM_EMAIL`
   - `CONTACT_TO_EMAIL`
4. Add each variable to Production, Preview, and Development as needed.
5. Redeploy the project.

### Option B: Vercel CLI

```bash
npx vercel
npx vercel env add RESEND_API_KEY
npx vercel env add CONTACT_FROM_EMAIL
npx vercel env add CONTACT_TO_EMAIL
npx vercel --prod
```

The contact function is located at `api/contact.js`. The portfolio calls it through `POST /api/contact`.

## 6. Use a production domain

1. In Resend, open **Domains** and add your domain.
2. Add the DNS records shown by Resend.
3. Wait until Resend marks the domain as verified.
4. Change `CONTACT_FROM_EMAIL` to an address on that domain.
5. Redeploy and submit another test message.

## Other commands

```bash
npm run build
npm run lint
npm run preview
```

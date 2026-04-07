# Resend Email Configuration

To enable email notifications, add the following environment variables to your `.env.local` file:

```env
# Resend API Key (get from https://resend.com/api-keys)
RESEND_API_KEY=your_resend_api_key_here

# Support email address to receive notifications
SUPPORT_EMAIL=your-support-email@example.com
```

## Setup Instructions

1. **Get Resend API Key:**
   - Sign up at [resend.com](https://resend.com)
   - Navigate to API Keys section
   - Create a new API key
   - Copy the key to `RESEND_API_KEY` in `.env.local`

2. **Configure Email:**
   - Set `SUPPORT_EMAIL` to the email address where you want to receive support notifications
   - Update the `from` field in `app/api/send-email/route.ts` with your verified domain email

3. **Verify Domain (Optional but Recommended):**
   - For production use, verify your domain in Resend dashboard
   - Update the `from` email in the API route from `onboarding@resend.dev` to your verified domain

## How It Works

When a user sends a message in the chatbot:
1. The message is sent to both Telegram (existing) and Email (new)
2. Email notifications include:
   - User ID
   - Chat ID
   - Full message content
   - Timestamp

The email is sent asynchronously and won't block the chat experience if it fails.

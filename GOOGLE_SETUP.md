# Google Sign-In Setup Instructions

## Clerk Dashboard Setup

1. Go to your Clerk Dashboard (https://dashboard.clerk.com)
2. Select your application
3. Navigate to "User & Authentication" → "Social Connections"
4. Enable Google OAuth provider
5. Configure the OAuth settings:
   - **Client ID**: Your Google OAuth Client ID
   - **Client Secret**: Your Google OAuth Client Secret

## Google Cloud Console Setup

1. Go to Google Cloud Console (https://console.cloud.google.com)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client IDs"
5. Configure OAuth consent screen if not already done
6. Create OAuth 2.0 credentials:
   - Application type: iOS (for mobile app)
   - Bundle ID: Your app's bundle ID (found in app.json)

## Important URLs for Clerk Setup

When setting up Google OAuth in Clerk, you'll need to provide redirect URLs:
- For development: `exp://localhost:8081/--/`
- For production: Your app's custom scheme (gallery-app://)

## Testing

After setup:
1. Start your Expo app: `npm start`
2. The Google sign-in button should work
3. Users will be redirected to Google for authentication
4. After successful auth, they'll return to your app

## Troubleshooting

- Make sure your Google OAuth client is configured for the correct platform
- Check that redirect URLs match between Google Console and Clerk
- Ensure your app's scheme is properly configured
- Check Expo logs for any OAuth errors
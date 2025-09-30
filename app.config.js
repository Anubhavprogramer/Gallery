import 'dotenv/config';

export default ({config}) => ({
    ...config,
    scheme: "gallery-app",
    extra: {
        EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY: process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY,
    },
});
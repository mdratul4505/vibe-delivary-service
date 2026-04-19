// Firebase Configuration Setup
// Replace these values with your actual Firebase project config

const firebaseConfig = {
  apiKey: "your-actual-api-key-here",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};

// Instructions:
// 1. Go to https://console.firebase.google.com/
// 2. Create a new project or select existing one
// 3. Click the gear icon → Project settings
// 4. Scroll down to "Your apps" section
// 5. Click the "</>" icon to add a web app
// 6. Register your app with name "Vube Delivery"
// 7. Copy the config object and replace the values above
// 8. Enable Authentication:
//    - Go to Authentication → Sign-in method
//    - Enable Email/Password
//    - Enable Google (configure OAuth consent screen)
// 9. Add localhost to authorized domains:
//    - Authentication → Settings → Authorized domains
//    - Add "localhost"

export { firebaseConfig };
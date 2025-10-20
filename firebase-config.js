// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyByYPmMMdOuWL9zcVsF9rPHHU4aSyv4CDY",
  authDomain: "vip1gaming-panel.firebaseapp.com",
  databaseURL: "https://vip1gaming-panel-default-rtdb.firebaseio.com",
  projectId: "vip1gaming-panel",
  storageBucket: "vip1gaming-panel.firebasestorage.app",
  messagingSenderId: "1073087284323",
  appId: "1:1073087284323:web:f0b3b3c433d56f42b5e456",
  measurementId: "G-WTHBXTKB0M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };
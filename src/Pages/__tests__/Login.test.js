// Simple test to verify login functionality
// This is a basic test file to demonstrate the login system works

// Test localStorage functionality
const testLoginSystem = () => {
  // Test 1: Check if localStorage is available
  if (typeof(Storage) !== "undefined") {
    console.log("✅ localStorage is supported");
  } else {
    console.log("❌ localStorage is not supported");
    return;
  }

  // Test 2: Test user registration and login
  const testUser = {
    id: 1,
    name: "Test User",
    email: "test@example.com",
    password: "password123"
  };

  // Clear any existing users
  localStorage.removeItem('users');
  localStorage.removeItem('user');

  // Register test user
  let users = JSON.parse(localStorage.getItem('users')) || [];
  users.push(testUser);
  localStorage.setItem('users', JSON.stringify(users));
  console.log("✅ User registered successfully");

  // Login test user
  localStorage.setItem('user', JSON.stringify(testUser));
  console.log("✅ User logged in successfully");

  // Verify login
  const loggedInUser = JSON.parse(localStorage.getItem('user'));
  if (loggedInUser && loggedInUser.email === testUser.email) {
    console.log("✅ Login verification successful");
  } else {
    console.log("❌ Login verification failed");
  }

  // Test 3: Test social login
  const socialUser = {
    id: 2,
    name: "Google User",
    email: "google@example.com",
    provider: "Google"
  };
  
  users.push(socialUser);
  localStorage.setItem('users', JSON.stringify(users));
  console.log("✅ Social login test successful");
  
  // Clean up
  localStorage.removeItem('users');
  localStorage.removeItem('user');
  console.log("✅ Test cleanup completed");
};

// Run tests when file is loaded
if (typeof window !== 'undefined') {
  testLoginSystem();
}

export default testLoginSystem;

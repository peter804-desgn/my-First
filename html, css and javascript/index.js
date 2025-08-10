import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBCkYt9Iwdx9cxm-oejKVSKaj5P4WZsb8g",
  authDomain: "web-development-1f3f6.firebaseapp.com",
  projectId: "web-development-1f3f6",
  storageBucket: "web-development-1f3f6.firebasestorage.app",
  messagingSenderId: "883378844835",
  appId: "1:883378844835:web:1bdc692717c5858352fb16",
  measurementId: "G-8WKGP7LN1E"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
// simulate loading and initialize login flow
window.onload = function () {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    loader.classList.add("hide"); // Trigger fade out animation
    // Wait for fade-out to finish before hiding loader completely
    setTimeout(() => {
      loader.style.display = "none";
    }, 500);  // Matches css transition duration
 
    // Attach login handler
    const emailForm = document.getElementById("emailForm");
    emailForm.addEventListener("submit", async (e) => {
      e.preventDefault();
    

    const email = document.getElementById("emailInput").value.trim();
      const password = document.getElementById("passwordInput").value;
      const submitBtn = document.querySelector("button[type='submit']");
      const spinner = submitBtn.querySelector(".spinner");
      const btnText = submitBtn.querySelector(".btn-text");
      const errorMessage = document.getElementById("errorMessage");

      // show spinner and disable button
      submitBtn.disabled = true;
      spinner.classList.remove("hide");
      btnText.textContent = "Logging in ...";
      errorMessage.textContent = "";

      //Client-side validation
      if (!email || !email.includes("@")) {
        errorMessage.textContent = "Please enter a valid email address.";
        resetButton(submitBtn, spinner, btnText);
        return;
              }
              try{
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        console.log("Logged in:", userCredential.user );
        greetuser(); //optional: show greeting
        window.location.href = "/dashboard.html"; //redirect after login
      } catch (error) {
        let friendlyMessage = "Something went wrong. Please try again.";
                switch (error.code) {
          case "auth/user-not-found":
            friendlyMessage = "No account found with this email.";
            break;
          case "auth/wrong-password":
            friendlyMessage = "Incorrect password. Please try again.";
            break;
          case "auth/invalid-email":
            friendlyMessage = "Invalid email format.";
            break;
        }
        errorMessage.textContent = friendlyMessage;
      }finally {
                resetButton(submitBtn, spinner, btnText);
      }
    
  });

    const content = document.getElementById("content");
    content.style.display = "block"; // Make content visible
    content.classList.add("show");   // Trigger fade-in

    //NEW: show email section after content fades in
    const emailSection = document.getElementById("emailSection");
    setTimeout(() => {
      emailSection.style.display = "block";
      emailSection.classList.add("show");
    }, 1000);  // Delay to let content fade in first

  }, 2000); // 2 seconds loading
};
function greetuser(){
  alert("You are amazing! Thanks for visiting 🌟");
}

// 🔁 Reset button state
function resetButton(button, spinner, btnText) {
  button.disabled = false;
  spinner.classList.add("hide");
  btnText.textContent = "Continue";
}



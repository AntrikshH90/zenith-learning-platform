# 🛠️ Zenith: Setup & Practice Sheet
*Here is your dual-guide: Part 1 teaches you how to install the professional tools used to build Zenith, and Part 2 gives you a fun, beginner-friendly coding challenge!*

---

## Part 1: The Real-World Setup (Node.js & Vite)
To actually build a React app like Zenith, you need the professional tools installed on your computer. You can do this right now!

### Step 1: Download Node.js
1. Go to your web browser and search for **"Download Node.js"** (or go directly to `nodejs.org`).
2. Download the version that says **LTS (Long Term Support)**. This is the most stable version.
3. Run the installer file you downloaded. Just click "Next" through all the default options (you don't need to change any settings).

### Step 2: Verify it Works
1. Open your computer's **Command Prompt** (on Windows) or **Terminal** (on Mac).
2. Type exactly this and press Enter:
   `node -v`
3. *If it shows a version number (like `v20.11.0` or `v22.x`), congratulations! You have the core engine installed perfectly.*

### Step 3: Create Your First React App (Using Vite!)
1. Keep your Terminal/Command Prompt open.
2. Type this exact command to use Vite (the super-fast app builder) to create a new folder:
   `npm create vite@latest my-first-app -- --template react`
3. Once it creates the files, run these final three commands one by one to start your server:
   `cd my-first-app` *(This moves you inside the folder)*
   `npm install` *(This downloads all the React tools)*
   `npm run dev` *(This turns on your private web server)*
4. *It will give you a local web link (usually `http://localhost:5173`). Copy and paste that link into your browser. You just built your first React app!*

---

## Part 2: The Fun HTML/JavaScript Challenge! 🎮
Before diving deep into complex React, let's practice the absolute basics from our Notes: HTML (the structure) and JS (the brain).

### The Challenge: "The Power Level Checker"
**Goal:** Create a simple webpage that asks for your name, and when you click a button, a popup alert tells you your personal "Zenith Power Level."

### Instructions:
1. Create a brand new, empty file anywhere on your computer and name it exactly `challenge.html`
2. Copy and paste the entire "Starter Code" below into that empty file.
3. Look for the `<!-- YOUR MISSION -->` comments and try to fill in the blanks!
4. Save the file.
5. Double-click the `challenge.html` file to open it in your web browser and test if your code works!

### The Starter Code:

```html
<!DOCTYPE html>
<html>
<head>
  <title>Zenith Power Checker</title>
  <style>
    /* A little CSS here to make it look like Zenith's dark mode automatically! */
    body { background-color: #1a1a1a; color: white; font-family: sans-serif; padding: 50px; text-align: center; }
    input, button { padding: 10px; font-size: 16px; margin: 10px; border-radius: 5px; }
    button { background-color: #f97316; color: white; cursor: pointer; border: none; font-weight: bold; }
  </style>
</head>
<body>

  <!-- ========================================== -->
  <!-- STEP 1: HTML STRUCTURE                     -->
  <!-- ========================================== -->
  
  <!-- YOUR MISSION 1: Add a big Heading (h1) that says "Discover Your Power Level!" to replace the text below -->
  PLACEHOLDER TEXT HERE
  
  <p>Enter your username below:</p>
  
  <input type="text" id="usernameBox" placeholder="e.g. Lucifer" />
  
  <!-- YOUR MISSION 2: Add a Button (button tag) that says "Check Power" -->
  <!-- IMPORTANT: make sure to add this inside the first button tag to make it click: onclick="checkPower()" -->
  
  
  <!-- ========================================== -->
  <!-- STEP 2: JAVASCRIPT LOGIC                   -->
  <!-- ========================================== -->
  <script>
    function checkPower() {
      // This line grabs whatever text you typed into the input box!
      const name = document.getElementById("usernameBox").value;
      
      // YOUR MISSION 3: Create a variable named 'powerLevel' and set it to a high number (like 9000).
      
      
      // YOUR MISSION 4: Write an `if / else` statement! 
      // rules:
      // If the 'name' is empty (""), use alert("Please enter a name!")
      // Else, use alert("Hello " + name + "! Your power level is " + powerLevel)
      
    }
  </script>

</body>
</html>
```

*Have fun trying to solve the 4 missions! If you get stuck on the code or the installation steps, just come back and ask me for the solution or for help!*

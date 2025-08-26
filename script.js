/***********************************************
 * Part 1: Variables and Conditionals
 ***********************************************/
let userName = "Student";
let currentHour = new Date().getHours();

// Simple conditional based on time of day
let greeting;
if (currentHour < 12) {
  greeting = "Good morning, " + userName + "!";
} else if (currentHour < 18) {
  greeting = "Good afternoon, " + userName + "!";
} else {
  greeting = "Good evening, " + userName + "!";
}

/***********************************************
 * Part 2: Custom Functions
 ***********************************************/
// Function 1: Display a greeting
function showGreeting() {
  document.getElementById("output").textContent = greeting;
}

// Function 2: Display the current time
function showTime() {
  const now = new Date();
  document.getElementById("output").textContent = 
    "The current time is: " + now.toLocaleTimeString();
}

/***********************************************
 * Part 3: Loops
 ***********************************************/
// Example with a for loop
function showList() {
  let fruits = ["Apple", "Banana", "Cherry", "Mango"];
  let listHTML = "<ul>";
  for (let i = 0; i < fruits.length; i++) {
    listHTML += "<li>" + fruits[i] + "</li>";
  }
  listHTML += "</ul>";
  document.getElementById("output").innerHTML = listHTML;
}

// Example with a while loop
let count = 0;
while (count < 1) {
  console.log("Loop setup complete!"); 
  count++;
}

/***********************************************
 * Part 4: DOM Interactions
 ***********************************************/
// 1. Change text when buttons are clicked
document.getElementById("greetBtn").addEventListener("click", showGreeting);

// 2. Show time dynamically
document.getElementById("timeBtn").addEventListener("click", showTime);

// 3. Display a generated list
document.getElementById("listBtn").addEventListener("click", showList);

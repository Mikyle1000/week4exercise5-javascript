// TODO: Create a multiline string using template literals
const welcomeMessage = `This is a multiline string
And this is the next line
And this is the third line`;

console.log("--- Multiline String ---");
console.log(welcomeMessage);


// TODO: Create a function that uses template literals for HTML generation
const createUserCard = (user) => {
  return `
    <div class="user-card">
      <h2>${user.name}</h2>
      <p>Role: ${user.role}</p>
      <p>Location: ${user.location}</p>
    </div>
  `;
};

const sampleUser = {
  name: "Mikyle Petersen",
  role: "Front-End Developer",
  location: "Cape Town"
};

console.log("\n--- Generated HTML ---");
console.log(createUserCard(sampleUser));


// TODO: Convert regular functions to arrow functions
// Regular function examples:
// function add(a, b) {
//   return a + b;
// }
// function greet(name) {
//   return "Hello, " + name + "!";
// }

// Converted to arrow functions:
const add = (a, b) => a + b;
const greet = (name) => `Hello, ${name}!`;

console.log("\n--- Arrow Functions ---");
console.log("Sum (5 + 3):", add(5, 3));
console.log(greet("Connor"));


// TODO: Use arrow functions with array methods
const scores = [45, 78, 92, 60, 85, 33, 99];

//1. filter(): Get passing scores (60 and above)
const passingScores = scores.filter((score) => score >= 60);

//2. map(): Apply a 5-point bonus (capped at 100)
const boostedScores = passingScores.map((score) => Math.min(score + 5, 100));

//3. reduce(): Calculate the total sum of boosted scores
const totalBoosted = boostedScores.reduce((acc, curr) => acc + curr, 0);

console.log("\n--- Array Methods with Arrow Functions ---");
console.log("Original Scores:", scores);
console.log("Passing Scores (>= 60):", passingScores);
console.log("Boosted Scores (+5, max 100):", boostedScores);
console.log("Total Boosted Score:", totalBoosted);
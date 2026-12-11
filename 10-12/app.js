let arr = [1, 2, 3, 4, 5];

for (const i of arr) {
  if (i % 2 === 0) console.log("Even");
  else console.log("Odd");
}

// Switch Case

let department = "Finance";

switch (department) {
  case "IT":
    console.log("Information Technology");
    break;
  case "HR":
    console.log("Human Resources");
    break;
  case "Finance":
    console.log("Finance Department");
    break;
  default:
    console.log("Invalid Department");
}

//Ternary Operator

let salary = 1000;

let result = salary > 500 ? "greater" : "lesser";

console.log(result);

// for loop and while loop and do while loop
for (let i = 1; i < 10; i++) {
  console.log(i);
}

let i = 1;
while (i < 10) {
  console.log(i++);
}
i = 1;
do {
  console.log(i);
  i++;
} while (i < 11);

// Funtion Calling

function greet() {
  console.log("Hey!");
}

greet();

// Example 1: Print "Hello" 5 times

for (var i = 0; i < 5; i++) {
  console.log("Hello");
}

// Example 2: Print Values from 1 to 5
let sequence = "";
for (let i = 1; i <= 5; i++) {
  sequence += i + " ";
}
console.log(sequence);

// Example 3: Print multiples of 2 from 1 to 10
for (let i = 1; i <= 10; i = i * 2) {
  console.log(i);
}
// alternative way to print multiples of 2 from 1 to 10
let sequence = "";
for (let i = 1; i <= 10; i = i * 2) {
  sequence += i + " ";
}
console.log(sequence);

// Example 4: Reverse Loop from 5 to 1
let sequence = "";
for (let i = 5; i > 0; i--) {
  sequence += i + " ";
}
console.log(sequence);

// Example 5: Factorial
let factorial = 1;
for (let i = 1; i <= 5; i++) {
  factorial *= i;
  console.log(factorial);
}

// Example 6: Find Sum from 1 to N
let N = 5;
let sum = 0;
for (let i = 1; i <= N; i++) {
  sum += i;
}
console.log(sum);

// Example 7: Loop from 1 to 10 using break
for (var guest = 1; guest <= 10; guest++) {
  console.log("guest", guest, "got the train");
  if (guest == 3) {
    break;
  }
}
// Example 8: Loop from 1 to 10 using continue
for (var guest = 1; guest <= 10; guest++) {
  if (guest == 3) {
    continue;
  }
  console.log("guest", guest, "got the train");
}
// Example 9: Predict the Output
let count = 1;
for (let i = 1; i < 10; i++) {
  count++;
  if (i == 5) {
    continue;
  }
}
console.log(count);
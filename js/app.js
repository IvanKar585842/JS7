let numbers1 = [3, 5, 7];
numbers1[1] = 10;
console.log(numbers1);

let strings = ["apple", "banana", "orange"];
strings.push("grape");
console.log(strings);

let numbers2 = [2, 4, 6, 8];
let sum = 0;

for (let i = 0; i < numbers2.length; i++) {
  sum += numbers2[i];
}

console.log(sum);

let numbers3 = [1, 2, 3, 4, 5];

for (let i = 0; i < numbers3.length; i++) {
  console.log(numbers3[i]);
}

let words = ["hello", "javascript", "array", "iteration", "code"];

for (let i = 0; i < words.length; i++) {
  if (words[i].length > 5) {
    console.log(words[i]);
  }
}

let numbers4 = [3, 7, 1, 9, 4, 6, 2, 8, 5, 10];
let max = numbers4[0];

for (let i = 1; i < numbers4.length; i++) {
  if (numbers4[i] > max) {
    max = numbers4[i];
  }
}

console.log(max);

let numbers5 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < numbers5.length; i++) {
  if (numbers5[i] % 2 === 0) {
    console.log(numbers5[i]);
  }
}

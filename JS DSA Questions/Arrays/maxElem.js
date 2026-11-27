// Maximum Element in Array

let arr = [20, 45, 75, 23, 32];
let max = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }
}

console.log("Maximum Element : " + max);

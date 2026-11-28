let arr = [1, 2, 3, 4, 5];
// output - [3,4,5,1,2]

// Brute force method 1

// let k = 2;
// for (let j = 1; j <= k; j++) {
//   let copy = arr[0];
//   for (let i = 0; i < arr.length - 1; i++) {
//     arr[i] = arr[i + 1];
//   }
//   arr[arr.length - 1] = copy;
// }
// console.log(arr);

// Optimize code method - 2

let temp = new Array(arr.length);
let k = 4;
k = k % arr.length;

for (let i = 0; i < arr.length; i++) {
  temp[i] = arr[(i + k) % arr.length];
}

console.log(temp);

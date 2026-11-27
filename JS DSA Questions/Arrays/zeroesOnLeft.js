// All Zeroes On left and All ones on Right

let arr = [1, 1, 0, 1, 0, 0, 1, 0];
let i = 0,
  j = 0;
while (i < arr.length) {
  if (arr[i] == 0) {
    let temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
    j++;
  }
  i++;
}

console.log(arr);


// let j = 0;
// for (let i = 0; i <= arr.length; i++) {
//   if (arr[i] == 0) {
//     arr[j] = arr[i];
//     j++;
//   }
// }

// for (let i = j; i < arr.length; i++) {
// arr[i] = 1;
// }

// console.log(arr);

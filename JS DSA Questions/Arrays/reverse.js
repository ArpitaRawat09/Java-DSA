let arr = [20, 45, 75, 23, 32];

// Reverse using Extra Space
// let temp = new Array(arr.length);

// let i = 0;
// for(let j=arr.length-1; j>=0; j--){
//     temp[i] = arr[j];
//     i++;
// }

// console.log(temp);


// Reverse without extra Space
let i = 0,
  j = arr.length - 1;
while (i < j) {
  let temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
  i++;
  j--;
}

console.log(arr);

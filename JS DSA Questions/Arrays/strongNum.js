// Strong Number
let num = 145;
let copy = num;
let newNum = 0;
while (num > 0) {
  let rem = num % 10;
  let fact = 1;

  for (let i = 1; i <= rem; i++) {
    fact *= i;
  }
  newNum += fact;
  num = Math.floor(num / 10);
}
if (copy == newNum) {
  console.log("Strong Number");
} else {
  console.log("Not Strong Number");
}

// console.log(1 + '1');
// console.log(1 - '1');
// console.log([] + {});
// console.log({} + []);

// callback function

// function getData(callback) {
//   setTimeout(() => {
//     console.log("Data received");
//     callback();
//   }, 2000);
// }

// function showData() {
//   console.log("Show Data");
// }

// getData(showData);

// Promises

// const getData = new Promise((resolve, reject) => {
// //   let success = "";  //error
//   let success = true ; // resolve state

//   if (success) {
//     resolve("Data Recieved");
//   } else {
//     reject("Error Occured");
//   }
// });

// getData
//   .then((result) => console.log(result))
//   .catch((error) => console.log(error));

// function getData() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Data Recieved");
//     }, 2000);
//   });
// }

// async function showData() {
//   try {
//     const result = await getData();
//     console.log(result);
//   } catch (error) {
//     console.log(error);
//   }
// }
// showData();


const obj1 = {a: 1, b: { c: 2 } };
const obj2 = { ...obj1};
obj2.b.c = 5;
console.log(obj1.b.c);

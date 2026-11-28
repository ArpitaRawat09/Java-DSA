// console.log(1 + '1');
// console.log(1 - '1');
// console.log([] + {});
// console.log({} + []);

// callback function

function getData(callback) {
  setTimeout(() => {
    console.log("Data received");
    callback();
  }, 2000);
}

function showData() {
  console.log("Show Data");
}

getData(showData);

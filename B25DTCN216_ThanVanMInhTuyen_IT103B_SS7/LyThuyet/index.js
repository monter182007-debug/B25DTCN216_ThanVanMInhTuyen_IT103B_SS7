// Cu phap cach tao ham
function handleSum(a = 2, b = 4) {
  console.log(arguments);

  let sum = a + b;
  return sum;
}
// Ham ko tra ve gia tri
function displayMenu() {
  console.log("List Do an");
}
// Dung ham
let sum1 = handleSum(10, 5);
let sum2 = handleSum();

console.log(sum1);
console.log(sum2);

displayMenu();
console.log(displayMenu());

// Arrow function

const handleSumV2 = (a, b) => a + b;

handleName();

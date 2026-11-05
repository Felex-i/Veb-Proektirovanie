const x = 10;                 
const y = 20;                 
const sumTemp = x + y;         

function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

function mul(a, b) {
  return a * b;
}

function div(a, b) {
  if (b === 0) {
    return null;
  }
  return a / b;
}

console.log("Сумма:", add(2, 3));
console.log("Разность:", sub(5, 2));
console.log("Умножение:", mul(3, 4));
console.log("Деление:", div(10, 2));

console.log("Сумма temp:", sumTemp);

let count = 5;
count = count + 1;
console.log("Счетчик:", count);
if (count > 0) {
  console.log('always');
}
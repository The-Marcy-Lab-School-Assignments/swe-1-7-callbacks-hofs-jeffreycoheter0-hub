// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
  arr.forEach((input, i) => {
    console.log(`Value: ${input}, index: ${i}.`);
  });
};

const makePeopleHappy = (arr) => {
  arr.forEach((object) => object.isHappy = true);
};

const getEvenNumbers = (arr) => {
  const double = arr.filter((nums) => {
    return nums % 2 === 0;
  })
  return double
};

const doubleEveryNumber = (arr) => {
  const double = arr.map((nums) => {
    return nums * 2;
  });
  return double
};

const convertToBooleans = (arr) => {
  return arr.map(Boolean)
};

// Create your own Higher Order Functions:
const myForEach = (arr, Callback) => {
  for (let i = 0; i < arr.length; i++) {
    Callback(arr[i]);
  }
};

const myMap = (arr, transform) => {
  const newArr = []
  for (let i = 0; i < arr.length; i++) {
    const transformed = transform(arr[i]);
    newArr.push(transformed);
  }
  return newArr
};

const myFilter = (arr, test) => {
  const newArr = [];
  for (let i = 0; i < arr.length; i++) {
    const currentValue = arr[i];
    if (test(currentValue)) {
      newArr.push(currentValue)
    }
  }
  return newArr
};

const myFind = (arr, test) => {
  for (let i = 0; i < arr.length; i++) {
    const currentIndex = arr[i];
    if (test(currentIndex)) {
      return currentIndex;
    }
  }
};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};

console.log(doubleEveryNumber([1, 2, 6, 7]))
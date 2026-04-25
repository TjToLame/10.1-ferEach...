function doubleValues(arr){
    let result = [];
    arr.forEach(val => result.push(val * 2));
    return result;
}

function onlyEvenValues(arr){
    let result = [];
    arr.forEach(val => {
        if (val % 2 === 0) result.push(val);
    });
    return result;
}

function showFirstAndLast(arr){
    let result = [];
    arr.forEach(str => result.push(str[0] + str[str.length - 1]));
    return result;
}

function addKeyAndValue(arr, key, value){
    arr.forEach(obj => obj[key] = value);
    return arr;
}

function vowelCount(str){
    let vowels = 'aeiou';
    let result = {};
    str.toLowerCase().split('').forEach(char => {
        if (vowels.includes(char)) {
            result[char] = (result[char] || 0) + 1;
        }
    });
    return result;
}

function doubleValuesWithMap(arr) {
    return arr.map(val => val * 2);
}

function valTimesIndex(arr){
    return arr.map((val, i) => val * i);
}


function extractKey(arr, key){
    return arr.map(obj => obj[key]);
}

function extractFullName(arr){
    return arr.map(obj => `${obj.first} ${obj.last}`);
}

function filterByValue(arr, key) {
    return arr.filter(obj => obj[key] !== undefined);
}

function find(arr, searchValue) {
    return arr.filter(val => val === searchValue)[0];
}

function findInObj(arr, key, searchValue) {
    return arr.filter(obj => obj[key] === searchValue)[0];
}

function removeVowels(str) {
    let vowels = 'aeiou';
    return str.toLowerCase().split('').filter(char => !vowels.includes(char)).join('');
}

function doubleOddNumbers(arr) {
    return arr.filter(val => val % 2 !== 0).map(val => val * 2);
}
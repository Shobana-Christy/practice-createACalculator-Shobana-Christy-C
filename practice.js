const input = require(`readline-sync`);
//Absolute Value Calculation:
function calAbsValue(x){
    return Math.abs(x);
}
console.log(calAbsValue(-45.67));

// Power Calculation:
function calPower(x,y){
    return Math.pow(x,y);
}
console.log(calPower(5,3));

// Square Root Finder:
function calSqrt(x){
    return Math.sqrt(x);
}
console.log(calSqrt(144));

// Maximum and Minimum Finder: 
function findMaxAndMin(arr){
     let obj = {
        max : Math.max(...arr),
        min : Math.min(...arr)
    }
    return `Largest value = ${obj.max}, Smallest value = ${obj.min}` ;
}
console.log(findMaxAndMin([3, 78, -12, 0.5, 27]));

// Random Number Generator:
function findRandomNum(min,max){
    return Math.floor(Math.random() * (max - min)) + min;
}
console.log(findRandomNum(1,50));

// Custom Rounding:
function roundToDecimal(num){
    return Math.round(num * 100)/100;
}
console.log(roundToDecimal( 23.67891));

/** 
    Combine the individual functions into a single "calculator" program 
    where the user can select an operation and input the required values. 
*/

//Getting user input for the operation.
function getUserOption() {
    let userChosenOption; 
    do {
        if(userChosenOption < 1 || userChosenOption > 6) {
            console.log("You have selected wrong option. Please select again.")
        }
        userChosenOption = input.questionInt(`Choose your option below: 1 or 2 or 3... 
        1. Absolute Value Calculation,
        2. Power Calculation,
        3. Square Root Finder,
        4. findMaxAndMin,
        5. findRandomNum,
        6. roundToDecimal
        \n `);
    } while (userChosenOption < 1 || userChosenOption > 6);
    console.log(`You have entered ${userChosenOption}`);
    return userChosenOption;
}

// 1. get user option
// 2. get the input values for the chosen function
// 3. call the chosen function with the given inputs
function calculateUserChosenFunction(userSelectedFunction) {
    let calculator = {
        calAbsValue,
        calPower,
        calSqrt,
        findMaxAndMin,
        findRandomNum,
        roundToDecimal
    };
    console.log(userSelectedFunction);
    switch(userSelectedFunction){
        case 1:
            console.log("You have chosen the option 1. Absolute Value Calculation");
            let  userInput = input.questionFloat(`Enter a number to convert absolute value: `);
            console.log(`The absolute value for ${userInput} is ${calculator.calAbsValue(userInput)}`);
            break;
        case 2:
            console.log("You have chosen the option 2. Power Calculation");
            let userInputBase = input.questionFloat(`Enter a base value: `) ;
            let userInputPower = input.questionFloat(`Enter a number for power: `);
            console.log(`The power calculation for the base value ${userInputBase} and the power ${userInputPower} is  ${calculator.calPower(userInputBase,userInputPower)}`);   
            break;
        case 3:
            console.log("You have chosen the option 3. Square Root Finder");
            let userInput3 = input.questionFloat(`Enter a number to calculate square root: `);
            console.log(`The square root  for the number ${userInput3} is ${calculator.calSqrt(userInput3)}`);
            break;
        case 4:
            console.log("You have chosen the option 4. findMaxAndMin");
            let userInput4 = input.question(`Enter the numbers:`);
            let userArray = userInput4.split(",").map(Number);
            console.log(`The largest and the smallest value from the given numbers ${userInput4}  
                "${calculator.findMaxAndMin(userArray)}"`);
            break;
        case 5:
            console.log("You have chosen the option 5. findRandomNum");
            let userInputMin = input.questionInt(`Enter the minimum value: `);
            let userInputMax = input.questionInt(`Enter the maximum value: `);
            console.log(`The random integer for given numbers is ${userInputMin} and ${userInputMax} is ${calculator.findRandomNum(userInputMin,userInputMax)}`);
            break;
        case 6:
            console.log("You have chosen the option 6. Custom Rounding");
            let userInput6 = input.questionFloat(`Enter the value: `);
            console.log(`The custom rounding for the given number ${userInput6} is ${calculator.roundToDecimal(userInput6)}`);
            break;
        default:
            console.log(`Given option is not valid`);
    }
}

let userOption = getUserOption();
calculateUserChosenFunction(userOption);

import{formatCurrency} from '../../scripts/utils/money.js';

//how many test casses can we have.Two type test cases we can have.
// 1= Basic Test Cases: Just testing cod work or not.
// 2= Edge Test Cases: Test with values that are tricky.

//automated test

console.log('test suit: Format currency')
//test suit testleri kimin için yapıldığına göre gruplandırır   

console.log('convert cent into dollar');
if(formatCurrency(2095) === '20.95'){
    console.log('passed');
}else{
    console.log('failed');
}

console.log('work with 0');
if(formatCurrency(0) === '0.00'){
console.log('passed');
}else{
    console.log('failed');
}

console.log('rouds up to the nearest sent');
if(formatCurrency(2000.5) === '20.01'){
console.log('passed');
}else{
    console.log('failed');
}


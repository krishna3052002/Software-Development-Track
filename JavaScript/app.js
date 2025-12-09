var test='Hello World';

console.log(test);
// how to check any data type
console.log(typeof test);

var num = "12.5";
// I can converted string to number
var convertedNum= parseFloat(num);

var num1=15;
// var result=convertedNum+num1;
var result= parseFloat(num)+num1;

console.log(result);


// if else syntex
var status="rain";

if(status=="rain")
{
    console.log('I can go outside');
}
else
{
    console.log('I cant go outside');
}


// How to create a object 
var person={
  hand: 2,
  eye:2,
  hair: 'dont know',
  friends: result,
  father:{
    name:'Akhil Chandra Saha',
    age:55,
  },
}

console.log(person.eye);
console.log(person.father.age);


// Array
var friends=["hero",5,e];

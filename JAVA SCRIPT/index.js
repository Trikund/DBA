// Q. What is Language? :--
// Ans: Language is a system of communication that uses symbols, sounds, or gestures to convey meaning. 
//      It allows individuals to express thoughts, emotions, and ideas, and facilitates interaction and understanding among people. 
//      Language can be spoken, written, or signed, and it evolves over time to adapt to cultural and societal changes.

// Q. What is Token? :--
// Ans: Tokens are the smallest units of a programming language.


// Q. What are Keywords? :--
// Ans: Keywords are predefined words

// Q. What are Variables? :--
// Ans: Variables are the containers but which used to store some value and variables can be changed during the execution of a program.

// Q. What are Constants? :--
// Ans: Constants are the containers but we can't change the value of constants during the execution of a program.

// Q. What is Data Types? :--
// Ans: Data types are the classification of data which tells the compiler or interpreter how the programmer intends to use the data. 
//      It defines the type of value a variable can hold, such as numbers, strings, booleans, etc.
//    number, string, boolean, object, array, null, undefined, symbol, bigint

let a = 10; // number
let b = 20; // number
result = a + b; // number
console.log(a+b);
console.log(result);
console.log(typeof a);



let name;
console.log(name); // undefined
let d=null;
console.log(d); // null

let p= 4.680
console.log(p); // 4.680

let number1= 45465464745389754
let number2= 324
console.log(number1*number2); // 1.4880000000000002e+19
console.log(BigInt(number1*number2)); // 14880000000000002000n
console.log(typeof BigInt(number1*number2)); // bigint

let string1="12345";
console.log(string1); // 12345
console.log(typeof string1); // string

let string2="12345";
let num=Number(string2);
console.log(num); // 12345
console.log(typeof num); // number

let string3="23";
console.log(10*string3); // 230
console.log(10+string3); // 1023
console.log(string3+10); // 2310


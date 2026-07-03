// what is Higher order function : 
// Ans:-- Higher order function ability of the function to accept another function as a parameter.
// because higher order functions can take other functions as arguments, they can be used to create more abstract and reusable code.\
// abstract means that the code is not tied to a specific implementation, but rather can be used in a variety of contexts.
// reusable means that the code can be used multiple times without having to rewrite it, which can save time and reduce errors.

// What is CallBack  function:
// Ans:-- Funcuiton  which is paassed as a parameter inside the funciton is known as callback function.
// parameters of callback function are value, index, and array.
// value parameter is the current element being processed in the array.
// index parameter is the index of the current element being processed in the array.
// array parameter is the original array that map was called upon.
// because the callback function only needs to know the current element, the index and array parameters are not necessary in this case.

let hof (cof =>{

})


map filter reduce :these are higher order fucntions

let num=[1,2,3,4,5,6,7,8,9,10];
console.log(num);

// ********************* map **********
        // The map() method creates a new array populated with the results of calling a provided function on every element in the calling array.
        // parameters of map function are value, index, and array. 
        // The value parameter is the current element being processed in the array. 
        // The index parameter is the index of the current element being processed in the array. 
        // The array parameter is the original array that map was called upon.
        // such as in the example below, the map() method is used to create a new array that contains the elements of the original array multiplied by 10.
        // but in the example below, only the value parameter is used, which represents the current element being processed in the array.
        // because the map() method only needs to know the current element, the index and array parameters are not necessary in this case.


let num2=num.map((i) => {
    return i*10;
})
console.log(num2);

let num3=num.map((chacha,chachi) => {
    // console.log(value);
    // console.log(index);
    // console.log(array);
    console.log(`index ${chacha} , value ${chachi}`); 
    
    
})

// ***************filter**********
        // The filter() method creates a new array with all elements that pass the test implemented by the provided function. 
        // It takes a callback function as an argument, which is called for each element in the array. 
        // The callback function should return true to keep the element, or false to remove it from the new array.
        // such as in the example below, the filter() method is used to create a new array that contains only the elements of the original array that are greater than 5.
        // parameters of filter function are value, index, and array.
        // but in the example below, only the value parameter is used, which represents the current element being processed in the array.
        // because the filter() method only needs to know whether to keep or remove the current element, the index and array parameters are not necessary in this case.

let num3=num.filter((val) => {
    return val>5;
})
console.log(num3);

// ************** Reduce**********
//   Here four parameters are used in reduce function such as accumulator, current value, current index, and the original array.
//        The accumulator is the value that is returned after each iteration, and it is used to accumulate the result of the reduce function.
//        The current value is the value of the current element being processed in the array. The current index is the index of the current element being processed in the array. 
//       The original array is the array that is being reduced.
//       but in the example below, only the accumulator and current value parameters are used, which represent the accumulated value and the current element being processed in the array, respectively.
//     because the reduce() method only needs to know the accumulated value and the current element, the current index and original array parameters are not necessary in this case.


let num4=num.reduce((acc, val) => {
    return acc+val
}, 10)
console.log(num4);



for(i=0; i<9; i++){
    let sum=sum+num[i]
    return sum
}


// // The forEach() method executes a provided function once for each array element.
// // It takes a callback function as an argument, which is called for each element in the array.
let num5=num.forEach((value, index, array) => {

})

let object={
    name:"superman",
    age:50
}
for (const i in object) {
    
    const element = object[i];
    console.log(element);
    
}

for (const i of object) {
    console.log(i);
    
}


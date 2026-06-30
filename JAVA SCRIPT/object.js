// // What is Object :  Objects are the combination of the key and value pairs.

// let obj1={
//     name: "Shivam",
//     age: 23,
//     roll_no: 420
// }
// console.log(obj1);
// console.log(obj1.name);
// console.log(obj1.age);



let object = {
    course: "B.Tech",
    branch: {
        cse: "core computer fundamentals",
        mechanical: "core concept of the machine",
        civil: "core concept of the construction",
        content: {
            cse: {
                first_year: "basic of coding engineering",
                second_year: "Java",
                third_year: "webdev",
                fourth_year: "placement",
                placement: {
                    webdev: "Full Stack",
                    AI: "Propagation",
                    mobile_dev: "react_native"
                }
            },
            mechanical: {
                first_year: "basic of machines",
                second_year: "fluid mechanism",
                third_year: "machines mechanism",
                fourth_year: "engine principles"
            },
            civil: {
                first_year: "basic of civil engineering",
                second_year: "soil",
                third_year: "survey",
                fourth_year: "final construction",

                sum:()=>{
                    console.log(6+2);
                }
            }
        }
    }
}

//Above object are called nested object; 

console.log(object.branch.cse);
console.log(object.branch.content.cse.third_year);
console.log(object.branch.content.civil.sum());
console.log(typeof(object));


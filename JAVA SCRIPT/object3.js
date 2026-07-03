let user={
    user_name:"Shivam",
    email:"shivam420@gmail.com",
    contact:9567654325,
    type:"admin",
    age:23
}

console.log(user);
console.log(user.user_name);                                                             
console.log(user["email"]);

console.log(user["admin"]);

console.log(user.user_name="Nachnu");

console.log(user);


let myDate=new Date()

console.log(myDate);

console.log(myDate.getDate());
console.log(myDate.getDay());
console.log(myDate.getFullYear());
console.log(myDate.getHours());
console.log(myDate.getMinutes());
console.log(myDate.getSeconds());
console.log(myDate.toLocaleDateString());
console.log(myDate.toLocaleTimeString());
console.log(myDate.toJSON());



setInterval(() => {
    let myDate= new Date()

    console.log(myDate.getHours(),":",myDate.getMinutes(),":",myDate.getSeconds());
},100);


 console.log(Object.getOwnPropertyDescriptor(Math,"PI"));
 console.log(Object.getOwnPropertyDescriptor(user,"user_name"));



// Git Test

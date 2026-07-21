let url="https://fakestoreapi.com/products/";

let promise=new Promise((resolve,reject)=>{
    fetch(url)   
     .then((response)=>{
        if(response.ok){
            return response.json();
        }reject((error)=>{
            console.log("something went wrong");
        })
        
     }).then((data)=>{
        console.log(data[19]);
        //console.log(data[19].title);

     })
        
})
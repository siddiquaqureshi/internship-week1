const myPromise = new Promise((resolve, reject)=> {
    let completed = false;

    if(completed) {
        resolve("Task completed!");
    }
    else{
        reject("Task Failed!");
    }

});

myPromise
.then(result => console.log(result))
.catch(error => console.log(error));

const promise2 = new Promise((resolve,reject) => {
   let marks= 49;
    
    if(marks>50){
        resolve("Pass");
    }
    else{
        reject("Fail");
    }

});

promise2
.then(result => console.log(result))
.catch(error => console.log(error));

const fetchData = new Promise((resolve,reject) => {
    let success= true;

    if(success)
    {
        resolve("data fetched successfully");
    }
    else{
        reject("error: connection failed.");
    }
});

fetchData
.then(result => console.log(result))
.catch(error => console.log(error));



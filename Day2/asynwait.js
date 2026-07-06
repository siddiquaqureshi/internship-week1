const myPromise = new Promise((resolve, reject)=> {
    let completed = false;

    if(completed) {
        resolve("Task completed!");
    }
    else{
        reject("Task Failed!");
    }

});

async function checkTask() {
    try {
     const result = await myPromise
     console.log(result);
    }
    catch(error) {
      console.log(error);
    }
}

checkTask();
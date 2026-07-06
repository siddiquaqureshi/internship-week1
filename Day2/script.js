console.log("Hello Javascript");

/*normal functions*/
function greet() /*without parameter*/
{
    console.log("Hello");
}

greet();

function greet(name) /*with parameters*/
{
    console.log("Hello "+name);
}
 greet("Siddiqua");

 /*function add(a,b) /*function returning a value
 {
    return a+b;
 }

 console.log(add(5,7));*/


 /*arrow functions*/

/*function add(a,b){
    return a+b;
}*/
const add = (a,b) => {
    return a+b;
 };

 console.log(add(3,4));

const square = x => {  /*one parameter*/
    return x*x;
};

console.log(square(5));

const hello = () =>{  /*no parameters*/
    return "Hello";
};

console.log(hello());


/*implicit return*/
/*const multiply = (a,b) =>{
    return a*b;
} */

const multiply = (a,b) => a*b;

console.log(multiply(3,4))

const getUser = id => ({
    id:id,
    role:"Admin"
});

console.log(getUser(1));

const name = () =>
{
    console.log( "Siddiqua");
};

name();


const isEven = (n) =>
{
    if(n%2 ==0)
        return true;
    else 
        return false
}

console.log(isEven(9));

const area = (l,w) =>
{
    return l*w;
};

console.log(area(2,3));

const username= "Siddiqua";
let age= 20;
let city="Sukkur";

console.log(username +" "+ age+" "+ city);

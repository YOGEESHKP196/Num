console.log("Arithmetic Operators");
console.log("Addition");
let sum=4+5;
console.log("sum is: ",sum);

let x1=4;
let y1=5;
document.getElementById("res1").innerHTML=x1+y1;

let x=4;
let y=5;
document.getElementById("res").innerHTML=x+y;

//increment Operator
let A=4;
let B=5;
A=A++;
document.getElementById("res2").innerHTML=A+B;

let x2=4;
let y2=5;
x2 = x2+6;
document.getElementById("res3").innerHTML=x2+y2;

let x3=4;
let y3=5;
x3+=6;
document.getElementById("res4").innerHTML=x3+y3;

console.log("Subtraction");
let difference = 4-5;
console.log("difference is: ",difference);

//decrement operator
let x4=5;
let y4=4;
x4=x4--;
document.getElementById("res5").innerHTML=x4-y4;

let x5=5;
let y5=4;
x5 = x5-2;
document.getElementById("res6").innerHTML=x5-y5;

let x6=6;
let y6=4;
x6-=2;
document.getElementById("res7").innerHTML=x6-y6;

let x7=6;
let y7=4;
document.getElementById("res8").innerHTML=x7-y7;

console.log("Multiplication");
let product = 4*5;
console.log("Product is: ",product);

let x8=4;
let y8=5;
document.getElementById("res9").innerHTML=x8+y8*2;

let x9=4;
let y9=5;
document.getElementById("res10").innerHTML=(x9+y9)*2;

console.log("Division");
let quotient = 10/5;
console.log("quotient is: ",quotient );

console.log("Modulus");
let remainder = 10%3;
console.log("remainder is: ",remainder);

console.log("Exponentiation");
let power = 10**2;
console.log("Power is:",power);

console.log("Asignment Operator");
let a1=10;
console.log("a1 is:",a1);

let a2=10;
document.getElementById("res11").innerHTML=a2;

console.log("Addition Assignment");
let a3=10;
a3+=5;
console.log("a3 is:",a3);

console.log("Subtraction Assignment");
let a4=10;
a4-=5;
console.log("a4 is:",a4);

console.log("Multiplication Assignment");
let a5=10;
a5*=5;
console.log("a5 is: ",a5);

console.log("Division Assignment");
let a6=10;
a6/=5;
console.log("a6 is:",a6);

console.log("Comparision Operator");
console.log("Equal");
let a7=5;
let b7='5';
console.log("a7 is equql to b7: ",a7==b7);

console.log("Not Equal");
console.log("a7 is not equal to b7: ",a7!=b7);

console.log("Strict Equal");
console.log("a7 is strictly equal to b7: ",a7===b7);

console.log("Strict Not Equal");
console.log("a7 is strictly not equal to b7: ",a7!==b7);

console.log("Greater Than");
console.log("a7 is greater than b7: ",a7>b7);

console.log("Less Than");
console.log("a7 is less than b7: ",a7<b7);

console.log("Greater Than or Equal");
console.log("a7 is greater than or equal to b7: ",a7>=b7);

console.log("Less Than or Equal");
console.log("a7 is less than or equal to b7: ",a7<=b7);

console.log("Logical Operator");
console.log("AND");
let a8=true;
let b8=false;
console.log("a8 and b8 is:",a8&&b8);

let a9=5;
let b9=10;
let res = (a9!=b9) && (a9>b9);
document.getElementById("res12").innerHTML=res;

console.log("OR");
console.log("a8 or b8 is:",a8||b8);

console.log("Logical NOT");
console.log("not a8 is:",!a8);

let ress = !(a9==b9);
document.getElementById("res13").innerHTML=ress;

let rees = !(a9!=b9);
document.getElementById("res14").innerHTML=rees;

console.log("Bitwise Operator");
console.log("AND");
console.log("a8 and b8 is:",a8&b8);

console.log("OR");
console.log("a8 or b8 is:",a8|b8);

console.log("XOR");
console.log("a8 xor b8 is:",a8^b8);

console.log("Bitwise NOT");
console.log("not a8 is:",~a8);

console.log("Bitwise Left Shift");
console.log("a8 left shift by 1 is:",a8<<1);

console.log("Bitwise Right Shift");
console.log("a8 right shift by 1 is:",a8>>1);

console.log("Condition Operarator");
let result = (5>10)? 'Greater':'Smaller';
console.log(result);

//type Operator
console.log("typeof Operator");
let p=5;
console.log(typeof(p));

//instanceof Operator
console.log("instanceof Operator");
let date = new Date();
date instanceof Date;
console.log(date);

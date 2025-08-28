let str = "Namaskara";
document.getElementById("title").innerHTML=str;

//concatenate -> Join two or More String
let str1="Namaskara ";
let str2="Yogee";
document.getElementById("title1").innerHTML=str1+str2;

let concatstr = str1.concat(str2);
document.getElementById("title2").innerHTML=concatstr;

//Add values
let concatstr1 = str1.concat(str2).concat(" Hello");
document.getElementById("title3").innerHTML=concatstr1;

//Length
let strs1 = str1.length;
document.getElementById("title4").innerHTML=strs1+" :Stringlength"; 

//Substring
let substr = str.substring(0,2);
document.getElementById("title5").innerHTML="Substring : "+substr;

//Replace
let replaced = str.replace("Namaskara","Welcome");
document.getElementById("title6").innerHTML=replaced;

let replaced1 = str1.concat(str.replace("Namaskara","Welcome"));
document.getElementById("title7").innerHTML=replaced1;

//Convert Lower Case
let str5 = "Welcome to all LowerCase";
document.getElementById("title8").innerHTML=str5.toLowerCase();

//Convert Upper Case
let str6 = "Welcome to all UpperCase";
document.getElementById("title9").innerHTML=str6.toUpperCase();




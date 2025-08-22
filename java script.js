function add(a,b){
   return a + b;

}
function sub(a,b){
    return a - b;
}
function multiply(a,b){
    return a * b ;
}
function div(a,b){
    if(b==0){
    console.log("zero division error");
    }
    else{
        return (a/b);
    }
}
console.log(`addition of two no's ${add(20,20)}`);
console.log(`subtraction of two no's ${sub(20,50)}`);
console.log(`multiplication of two no's ${multiply(20,20)}`);
console.log(`division of two no's ${div(20,0)}`);   
//1.1
var message = prompt("Enter a message: ");
for(var i = 0; i < 6; i++){
    document.writeline(`<h${1 + i}>${message}</h${1 + i}>`);
}

//1.2
var sum = 0;
var numberInput = parseFloat(prompt("Enter a number: "));

while (!isNaN(numberInput) && numberInput !== 0 && sum + numberInput <= 100) {
    sum += numberInput;
    numberInput = parseFloat(prompt("Enter a number: "));
}

alert(`The sum of the entered numbers is: ${sum}`);

//1.3
var number_3_5 = parseInt(prompt("Enter a number: "));
if(isNaN(number_3_5)){
    alert("Invalid input. Please enter a valid number.");
}
else if(number_3_5 % 3 === 0 || number_3_5 % 5 === 0){
    alert("FizzBuzz! ");
}
else if(number_3_5 % 3 === 0){
    alert("Fizz!");
}
else if(number_3_5 % 5 === 0){
    alert("Buzz!");
}else{
    alert("None!");
}
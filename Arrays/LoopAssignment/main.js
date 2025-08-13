// 1. print nums from 1 to 10
console.log("1. Numbers is :");
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// 2.print reverse nums from 10 to 1
console.log("2. Reverse Numbers is :");
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// 3.print even nums from 1 to 20
console.log("3. Even Numbers from 1 to 20 is :");
for (let i = 1; i <= 20; i++) {
    if (i%2 == 0) {
        console.log(i);
    }
}

// 4.print Odd nums from 1 to 20
console.log("4. Odd Numbers from 1 to 20 is :");
for (let i = 1; i <= 20; i++) {
    if (i%2 != 0) {
        console.log(i);
    }
}

// 5.print sum of nums from 1 to 10
var sum = 0
for (let i = 1; i <= 10; i++) {
    sum+=i
}
console.log("5. Sum Numbers from 1 to 10 is : "+sum);

// 6.FizzBuzz part from 1 to 30
console.log("FizzBuzz to numbers from 1 to 30 is : ");
for (let i = 1; i <= 30; i++) {
    if(i%3 == 0 & i%5 == 0){
        console.log("FizzBuzz");
    }
    else if(i%3 == 0){
        console.log("Fizz");
    }
    else if(i%5 == 0){
        console.log("Buzz");
    }
    else{
        console.log(i);
    }
}


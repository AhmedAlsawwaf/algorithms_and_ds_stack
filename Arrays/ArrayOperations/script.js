//1. Accessing Elements
    let colors= ["red", "blue", "green", "yellow", "purple"];
    console.log("First Element is "+colors[0]+" and Last Element is "+colors[colors.length-1]);
    console.log("The second element is "+colors[1]);
    colors.splice(2,1,"orange")
    console.log(colors);

//2. Traversing an array
    let numbers = [10, 20, 30, 40, 50];
    for (let i = 0; i < numbers.length; i++) {
        console.log(numbers[i]);
    }

    for (let j = numbers.length-1; j >= 0; j--) {
        console.log(numbers[j]);
    }

//3. Searching in an array
    let numbersToSearch = [5, 10, 15, 20, 25];
    let existence = numbersToSearch.indexOf(25);
    if (existence == -1) {
        console.log("Not Found");
    }
    else{
        console.log("Found at position "+existence);
    }

//4. Sorting an array
    let scores = [50, 20, 70, 10, 40];
    scores.sort((a,b)=>a-b);
    console.log(scores);
    scores.sort((a,b)=>b-a);
    console.log(scores);

    let names = ["Shatha", "Sara", "Lina", "Sami", "Dalia"];
    names.sort()
    console.log(names);

//5.Inserting elements 
    let animals = ["dog", "cat", "rabbit"];
    animals.push("elephant")
    animals.unshift("Lion")
    //to avoid static indexes
    indexToInsert = animals.indexOf("dog")+1;
    animals.splice(indexToInsert ,0,"tiger")
    //or 
    // animals.splice(2 ,0,"tiger")
    console.log(animals);

//6.Deleting elements
    let fruits = ["apple", "banana", "cherry", "date"]
    console.log(fruits);
    fruits.shift();
    console.log(fruits);
    fruits.pop();
    console.log(fruits);
    fruits.splice(fruits.indexOf("banana"),1);
    console.log(fruits);

//7.Combining Arrays "five possible answers "
    let array1 = [1,2,3]
    let array2 = [4,5,6]
    // First way using "..." 
    array3= [...array1,...array2]
    console.log(array3);

// sec way using loops "Not good solution"
    // let iteration = array1.length+array2.length
    // console.log(iteration);
    // for (let i = array1.length, j=0; i < iteration,j<array2.length; i++,j++) {
    //         array1[i]=array2[j];
    // }
    // console.log(array1);
//third way using push
    // array1.push(...array2)
    // console.log(array1);
//fourth way using unshift
    // array2.unshift(...array1)
    // console.log(array2);

//fifth way using concat()
    // let array3 = array1.concat(array2);
    // console.log(array3);

//8.Splitting an array
    let items = ["a","b","c","d","e"];
    let itemsSplitted=3;
    const firstHalf = items.slice(0, itemsSplitted);
    const secondHalf = items.slice(itemsSplitted);
    console.log(items);
    console.log(firstHalf);
    console.log(secondHalf);

//9.Filtering elements
    let numbersToFilter =[1,5,10,15,20,25,30]
//First solution using filter    
    let filteredNumbers = numbersToFilter.filter(num=> num>15)
    console.log(filteredNumbers);
//Second Solution using loop
    // const filteredNumbers = [];
    // for (let i = 0; i < numbersToFilter.length; i++) {
    // if (numbersToFilter[i]> 15) {
    //     filteredNumbers.push(numbersToFilter[i]);
    // }
    // }
    // console.log(filteredNumbers);

//10.Advanced Challenge
//10.a.Remove duplicate elements from an array
    let input =[1,2,2,3,4,4,5,8,8]
//way one using set
    let output = [...new Set(input)];
    console.log(output);
//way two manual way
    // let output = [];
    // for (let i = 0; i < input.length; i++) {
    //     let isDuplicate = false;
    //     for (let j = 0; j < output.length; j++) {
    //         if (input[i] === output[j]) {
    //             isDuplicate = true;
    //             break;
    //         }
    //     }
    //     if (!isDuplicate) {
    //         output.push(input[i]);
    //     }
    // }
    // console.log(output);
//third way using filter
    // let output = input.filter((item, index) =>{
    //     console.log("item is "+item);
    //     console.log("index is "+index);
    //     return input.indexOf(item) === index});
    // console.log(output);

//10.b.Rotate array by n position
    let inputToRotate =[1,2,3,4,5,6];
    rotates =6;
    let n = rotates % inputToRotate.length
    for (let i = 0; i < n; i++) {
        inputToRotate.unshift(inputToRotate.pop());
    }
    console.log(inputToRotate);

//Bonus Challenge;-
    const firstArr = [1, 3, 5, 7,11];
    const secArr = [2, 4, 6, 8, 10];
    let mergedArr = [];
    let i = 0;
    let j = 0;  

    while (i < firstArr.length && j < secArr.length) {
        if (firstArr[i] < secArr[j]) {
            mergedArr.push(firstArr[i]);
            i++;
        } else {
            mergedArr.push(secArr[j]);
            j++;
        }
    }
    
    while (i < firstArr.length) {
        mergedArr.push(firstArr[i]);
        i++;
    }
    
    while (j < secArr.length) {
        mergedArr.push(secArr[j]);
        j++;
    }

    console.log(mergedArr);

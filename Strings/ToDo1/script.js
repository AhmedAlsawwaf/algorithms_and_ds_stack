// 1.Remove blanks
function removeBlanks(text) {
    let noBlanksText = text.split(" ").join("");
    return noBlanksText
}
console.log(removeBlanks("Ahmed Yousef Ibrahim Alsawaf"));
console.log(removeBlanks("Here We Go Let's Start Our Assignment"));

//2.Get Digits
function getDigits(text) {
    let input = text.split("");
    let numbersInInput=[];
    for (let i = 0; i < input.length; i++) {
        if (!isNaN(input[i])) {
            numbersInInput.push(input[i])
        }
    }
    let num = Number(numbersInInput.join(""));
    return num
}
console.log(getDigits("ahm12emsdl0234nsdkhb323h"));
console.log(getDigits("kjadfskldsf908897erwjklvsdkjnroiuo92139823"));

//3.Acronyms
function toAcronyms(text) {
    let splittedText = text.split(" ")
    let acronymsText =[]
    for (let i = 0; i < splittedText.length; i++) {
        acronymsText.push(splittedText[i][0])
    }
    let result =acronymsText.join("")
    return result.toUpperCase()
}
console.log(toAcronyms("ahmed yousef alsawaf - software engineer - alazhar university gaza"));
console.log(toAcronyms("my favourite sport is volleyball but the most i watched is football  "));

//4.Count non-spaces
function noneSpacesCounter(text) {
    let noneSpacesText = text.split(" ").join("")
    return noneSpacesText.length
}
console.log(noneSpacesCounter("Ahmed Yousef Alsawaf's iphone 16 "));
console.log(noneSpacesCounter("I did all my homeworks for today"));

//5.Remove shorter string
function removeShorterString(arr,minLength) {
    arr = arr.filter(item => item.length >= minLength)
    return arr
}
console.log(removeShorterString(['ahmed','is','a','senior','software','engineer'],3))
console.log(removeShorterString(['apple','banana','tig','watermelon','lemon','cucumber'],6))
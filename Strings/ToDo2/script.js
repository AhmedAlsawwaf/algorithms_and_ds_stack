//1.Reverse String
function reverseString(str) {
    let reversed = []
    for (let i = str.length-1 ; i >= 0; i--) {
        reversed.push(str[i]);
    }
    return reversed.join('')
}
console.log(reverseString('fawaslA miharbI fesuoY demhA'));

//2.Remove even length Strings
function removeEvenLengthString(strArray){
    let removedEven = strArray.filter(item => item.length % 2 !== 0)
    return removedEven
}
strArray = ['ahmed', 'yousef', 'ibrahim', 'alsawaf','ali','mohammed','essa','ameer','kareem'];
console.log(removeEvenLengthString(strArray));

//3.Integer to roman Numerals
function integerToRoman(num) {
    // const romanNumerals = [
    //     { value: 1000, symbol: 'M' },
    //     { value: 900, symbol: 'CM' },
    //     { value: 500, symbol: 'D' },
    //     { value: 400, symbol: 'CD' },
    //     { value: 100, symbol: 'C' },
    //     { value: 90, symbol: 'XC' },
    //     { value: 50, symbol: 'L' },
    //     { value: 40, symbol: 'XL' },
    //     { value: 10, symbol: 'X' },
    //     { value: 9, symbol: 'IX' },
    //     { value: 5, symbol: 'V' },
    //     { value: 4, symbol: 'IV' },
    //     { value: 1, symbol: 'I' }
    // ];
    // let result = '';
    // for (const { value, symbol } of romanNumerals) {
    //     while (num >= value) {
    //         result += symbol;
    //         num -= value;
    //     }
    // }
    // return result;
    const romanValues = { 'M':1000, 'D':500, 'C':100, 'L':50, 'X':10, 'V':5, 'I':1 };
    const sortedSymbols = Object.keys(romanValues).sort((a, b) => romanValues[b] - romanValues[a]);
    
    let result = '';

    for (const symbol of sortedSymbols) {
        const value = romanValues[symbol];
        while (num >= value) {
            result += symbol;
            num -= value;
        }
    }

    return result;

}

console.log(integerToRoman(1994));

//4.Roman to Integer Numerals
function romanToInteger(roman) {
    const romanValues = {
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000
    };

    let result = 0;
    for (let i = 0; i < roman.length; i++) {
        const currentVal = romanValues[roman[i]];
        const nextVal = romanValues[roman[i + 1]];
        if (nextVal > currentVal) {
            result += (nextVal - currentVal);
            i++;
        } else {
            result += currentVal;
        }
    }
    return result;
}

console.log(romanToInteger("MCMXCIV"));
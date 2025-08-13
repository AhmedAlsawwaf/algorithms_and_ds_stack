// var longestCommonPrefix = function(strs) {
//     let prefix = ""
//     if (strs.length === 0) return prefix
//     for(let i =0 ; i < strs[0].length ; i++){
//         let character = strs[0][i]
//         for(let j =0 ; j< strs.length ; j++){
//             if(strs[j][i] !== character) return prefix
//         }
//         prefix += character
//     }
//     return prefix
// };
var longestCommonPrefix = function (strs) {
    // let prefix = ""
    // if (strs.length === 0) return prefix
    if (strs.length === 0) return ""
 
    for (let i = 0; i < strs[0].length; i++) {
        // let character = strs[0][i]
        const character = strs[0][i]
       
        for (let j = 1; j < strs.length; j++) {
            // if (strs[j][i] !== character) return prefix
                if (i >= strs[j].length || strs[j][i] !==character ) {
                    return strs[0].substring(0,i)
                }
        }
        // prefix += character
    }
    // return prefix
    return strs[0]
};
console.log(longestCommonPrefix(['Ahmed','Ahmes','Ahmeee','Ahww']));
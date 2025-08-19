// function onlyCharacter(str) {
//     if (typeof str !== "string") {
//         return "Invalid"
//     }
//     // let word = str.replace(/\s+/g, "").toUpperCase();
//     let word = str.replaceAll(" ", "").toUpperCase();
//     return word;
// }
// console.log(onlyCharacter(" ha ck m e 1 @ru.c  n  "));

//==========================================================
function onlyCharacter(str) {
    if (typeof str !== "string") {
        return "Invalid"
    }
    let words = "";
    for (let ch of str) {
        if (ch !== " ") {
            words += ch;
        }
    }
    return words.toUpperCase()
}
console.log(onlyCharacter(true));



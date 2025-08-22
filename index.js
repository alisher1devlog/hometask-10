// const userName = "Alisher";

// function calcAge(birthday){
//     const curresntYear = 2021;
//     const age = curresntYear - birthday;

//     if (age<=60) {
//         var working = true;
//         const massage = `Peter is still employed`;
//         console.log(massage);
//     }

//     function yearsToRetire(){
//         const retiremnt = 60 - age;
//         console.log(`${userName} will be retired in ${retiremnt} years!`);
//         }
//     yearsToRetire();
// }

// calcAge(1975)


// const map = new Map([
//     ["a",1],
//     ["b",2],
//     ["c",3]
// ]);

// for(const [key, value] of map){
//     console.log(`${key}: ${value}`);
// }

// const set = new Set(["x","y","z"]);

// for(const value of set){
//     console.log(value);
// }

// const text = "Hello world hello everyone";
// const words = text.split(' ');
// console.log(typeof words);
// const wordFrequency = new Map();

// words.forEach(word) => {
//     wordFrequency.set(word,(wordFrequency.get(word) || ))
// }


function counter(str) {
    let newObj = {};
    for(let i of str){
        newObj[i] +=1;
    }
    let newArr = []
    for(let {key,value} of newObj){
        if(value === 1){
            newArr.push(key);
        }
    }
    return newArr;
}

console.log(counter("javascript"));




// const arr = [1, 2, 3, 4, 5];
// const result = arr.filter((item)=>item > 2);

// console.log(result);

const listAnimals = [
    "tigru",
    "elefant", //forbiddenWord
    "girafa",
    "urs",
    "leu",
    "leopard"
]

const filterFunction = (list, forbiddenWord, minWordLenght)=>{
    return(list.filter((animal)=>{
        if(animal != forbiddenWord && animal.length >= minWordLenght){
            return true;
        }
        else {
                return false;
            }
        }
    ))
}

console.log(filterFunction(listAnimals, "girafa", 4)); 
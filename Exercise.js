//Part 1
let Array = [];



for (let i = 0; i < Array.length; i++) {
  console.log(Array[i]);
}

//Part 2

for (let i = 0; i < Array.length; i++) {
  if (Array[i] % 2 === 0) {
    continue; 
  }
  console.log(Array[i]);
}

//Part 3

for (let i = 0; i < Array.length; i++) {
  if (Array[i] === 10) {
    break; 
  }
  if (Array[i] % 2 === 0) {
    continue;
  }
  console.log(Array[i]);
}
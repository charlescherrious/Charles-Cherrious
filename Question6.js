for (let i = 1; i <= 10; i++) {
    if (i === 3) {
        continue; // this will skip the value of i when i reaches 3 and continue the looping
    }
    
    if (i === 8) {
        break; //it will break and exit the loop when i reach 8.
    }
    
    console.log(i);
}

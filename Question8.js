
function calculateHypotenuse(adjacent, opposite) {
    const hypotenuse = Math.sqrt(adjacent * adjacent + opposite * opposite);
    return hypotenuse;
}

let hypotenuse = calculateHypotenuse(3, 4);
console.log(`The hypotenuse is: ${hypotenuse}`); 
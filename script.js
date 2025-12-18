function extractNumbers(str) {
  const matches = str.match(/\d+/g);
  return matches ? matches.map(Number) : [];
}
const text = "dswe009q3qru30212994";
const result = extractNumbers(text);

console.log(result); 

const printFibonacci = (current = 0, next = 1) => {
    console.log(current);
    if (current >= 144) {
        return;
    }
    setTimeout(() => {
        printFibonacci(next, current + next);
    }, 1000);
};
printFibonacci();

async function getProductTitles() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const products = await response.json();
        products.forEach(product => {
            console.log(product.title);
        });
    } catch (error) {
        console.error("Произошла ошибка при получении данных:", error.message);
    }
}
getProductTitles();

const red = document.getElementById('red');


function changeBackgroundColor() {
   document.body.style.backgroundColor = 'red';
}
red.addEventListener('click', changeBackgroundColor);

// Verilmiş massivdə tək ədədlərin cəmini hesablayan funksiya yazın.
const reqemler = [1, 2, 3, 4, 5];

const oddSum = (array) => {
    let sum = 0;
    array.forEach(num => {
        if (num % 2 != 0) sum += num;
    });
    return sum;
}
oddSum(reqemler);

// Massivdə olan ən böyük və ən kiçik ədədi qaytaran funksiya yazın.
const ededler = [5, 3, 9, 1, 4];

const findMaxMinNumber = (array) => {
    return {
        "min": Math.min(...array),
        "max": Math.max(...array)
    }
}

findMaxMinNumber(ededler)


// Verilən array - dəki məhsulların qiymətinin cəmini tapan bir funksiya yazın.
const products = [
    { name: "Telefon", price: 500 },
    { name: "Laptop", price: 1200 },
    { name: "Qulaqlıq", price: 100 }
];

const productPriceSum = (array) => {
    let sum = 0;
    array.forEach(item => {
        sum += item.price;
    });
    return sum;
}

productPriceSum(products);

// Bir array - dəki məhsulları  süzgəcdən keçirən bir funksiya yazın.
//Məsələn, category: "Elektronika" olan məhsulları seçin.
const myProducts = [
    { name: "Telefon", category: "Elektronika", price: 500 },
    { name: "Şalvar", category: "Geyim", price: 50 },
    { name: "Laptop", category: "Elektronika", price: 1200 },
    { name: "Ceket", category: "Geyim", price: 100 }
];

const searchCategoryProduct = (array,query) => {
    const result = array.find((item)=>item.category = query);
    return result;
}


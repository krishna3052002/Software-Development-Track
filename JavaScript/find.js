const products=[
    {id:01,name: "Xiaomi", description: "this is xiaomi", price:500, color:"Black"},
    {id:02,name: "Iphone", description: "this is Iphone", price:800, color:"Golden"},
    {id:03,name: "xiaomi", description: "this is xiaomi", price:500, color:"Black"},
    {id:04,name: "Iphone", description: "this is Iphone", price:800, color:"Gray"},
    {id:05,name: "xiaomi", description: "this is xiaomi", price:800, color:"Black"},
]

// for(let i=0;i<products.length;i++)
// {
//     const element=products[i];
//     if(element.id==03)
//     {
//         console.log(element);
//     }
// }

// const result=products.find(pd=>pd.id==10);
// console.log(result);

const result= products.filter(pd=> pd.color=="Black");
console.log(result);
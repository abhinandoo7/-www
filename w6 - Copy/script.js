let products=[
    {name:"laptop",price:50000,category:"electronics"},
    {name:"phone",price:20000,category:"electronics"},
    {name:"shirt",price:1000,category:"clothing"},
    {name:"jeans",price:2000,category:"clothing"},
    {name:"book",price:500,category:"books"},
];

function display(){

let search=document.getElementById("search").value.toLowerCase();
let category=document.getElementById("category").value;

let result=products.filter(p=>
    p.name.toLowerCase().includes(search)&&(category=="all"||p.category==category)
);
let output="";
result.forEach(p=>{
    output+=`
    <div class="card">
     <h3>${p.name}</h3>
     <p>${p.price}</p>
     <p>${p.category}</p>
    </div>
    `;    
});

document.getElementById("products").innerHTML=output ||"<p>No products found</p>";
}
display();
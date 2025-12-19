//Declare Array for Store Data
let products = [];
let p_index;

// const id = document.getElementById("productID");
const name = document.getElementById("productName");
const color = document.getElementById("productColor");
const category = document.getElementById("productCategory");
const price = document.getElementById("productPrice");
const t_body = document.getElementById("productTableBody");
const desc = document.getElementById("description");
const btn_a = document.getElementById("btn_add");
const btn_U = document.getElementById("btn_Up");
const search = document.getElementById("searchInput");
const filter = document.getElementById("filterSelect");

getLocal();
renderProduct();

const filterProduct = () => {
  const priceValue = filter.value;
  if (priceValue == "low") {
    const result = products.filter((product) => product.price < 100);
    renderProduct(result);
  } else if (priceValue == "all") {
    const result = products;
    renderProduct(result);
  } else if (priceValue == ">100<400") {
    const result = products.filter(
      (product) => product.price > 100 && product.price < 400
    );
    renderProduct(result);
  } 
  else if(priceValue=='Laptop'){
    const result = products.filter((product) => product.category=='Laptop');
    renderProduct(result);
  }
  else if(priceValue=='Phones'){
    const result = products.filter((product) => product.category=='Phones');
    renderProduct(result);
  }
  else if(priceValue=='Accessories'){
    const result = products.filter((product) => product.category=='Accessories');
    renderProduct(result);
  }
  else {
    const result = products;
    renderProduct(result);
  }
};
function searchProduct() {
  const userSearch = search.value.toLowerCase();
  const result = products.filter((product) =>
    product.name.toLowerCase().includes(userSearch)
  );
  console.log(`Result: ${result}`);
  renderProduct(result);
}
function updateProd() {
  const U_product = {
    id: products[p_index].id,
    name: name.value,
    color: color.value,
    category: category.value,
    price: price.value,
    desc: desc.value.trim() || "NaN",
  };
  products[p_index] = U_product;
  saveTolocal();
  renderProduct();
  closeModal();
}

function editProd(productId) {
  openModal();
  const index = products.findIndex((p) => p.id === productId);
  const myproduct = products[index];
  name.value = myproduct.name;
  color.value = myproduct.color;
  category.value = myproduct.category;
  price.value = myproduct.price;
  desc.value = myproduct.desc;
  btn_U.style.display = "block";
  btn_a.style.display = "none";
  p_index = index;
}
function createProduct() {
  let newProduct = {
    id: Date.now(),
    name: name.value,
    color: color.value,
    category: category.value,
    price: price.value,
    desc: desc.value.trim() || "NaN",
  };
  products.push(newProduct);
  saveTolocal();
  renderProduct();
  clearValue();
  closeModal();
}
function renderProduct(product_list = products) {
  t_body.innerHTML = "";
  product_list.forEach((items) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `

            <td class="px-6 py-4">${items.id}</td>
            <td class="px-6 py-4 font-medium text-gray-900">${items.name}</td>
            <td class="px-6 py-4">${items.color}</td>
            <td class="px-6 py-4">${items.category}</td>
            <td class="px-6 py-4">${items.price}</td>
            <td class="px-6 py-4 text-center">
              <button onclick="editProd(${items.id})" class="text-black hover:underline bg-green-500 px-[10px] py-[4px] rounded-[5px] mr-2">Edit</button>
              <button onclick="deleteProduct(${items.id})" class="text-white hover:underline bg-red-500 px-[10px] py-[4px] rounded-[5px]">Delete</button>
            </td>

`;
    t_body.append(tr);
  });
}

function clearProduct() {
  products.length = 0;
  t_body.innerHTML = "";
}
function clearValue() {
  name.value = "";
  price.value = "";
  category.value = "";
  desc.value = "";
  color.value = "";
}
function deleteProduct(productId) {
  const index = products.findIndex((p) => p.id === productId);
  products.splice(index, 1);
  saveTolocal();
  renderProduct();
}

function closeModal() {
  document.getElementById("crud-modal").classList.add("hidden");
}
function openModal() {
  document.getElementById("crud-modal").classList.remove("hidden");
}

function saveTolocal() {
  localStorage.setItem("products", JSON.stringify(products));
}

function getLocal() {
  const data = localStorage.getItem("products");
  if (data) {
    products = JSON.parse(data);
  }
}

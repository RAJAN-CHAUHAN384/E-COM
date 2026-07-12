// array to store proucts in cart
let products;

let cartBox = document.getElementById("cart-box");
cartBox.className = "m-2 border-2 border-red-500 hidden grid grid-cols-4";

homeBtn.addEventListener("click", () => {
  /*mainContainer.style.display = "block";*/
  cartBox.classList.add("hidden");
  proceedDiv.classList.add("hidden");

  mainContainer.classList.remove("hidden");
  searchBar.classList.remove("hidden");
  footer.classList.remove("hidden");
  
});

cartBtn.addEventListener("click", () => { 
    
    mainContainer.classList.add("hidden");
    searchBar.classList.add("hidden");
    footer.classList.add("hidden");

    cartBox.classList.remove("hidden");
    proceedDiv.classList.remove("hidden");

    if(products.length === 0){
      cartBox.innerHTML = "<h2 id='empty-cart-msg' class='m-2 p-2'>No products in cart</h2>";
    }
});

function productToCart(product)
{
  let existing = products.find(p=> p.Id === product.id);
  if(existing)
  {
    if(existing.count>=product.stock)
    {
      alert("out of stock");
      return;
    }
    existing.count++;
    
    saveToLocalStorage(products);
    let countSpan = document.getElementById(`count-${product.id}`);
    countSpan.innerText = `count: ${existing.count}`;
    return;
  }

  let cartProduct = {
    title: product.title,
    price: product.price,
    stock: product.stock,
    Id: product.id,
    count: 1
  }

  products.push(cartProduct);
  saveToLocalStorage(products);

  renderCartItem(cartProduct);  
}


mainFrame.appendChild(cartBox);

function renderCartItem(product)
{

  let emptyMsg = document.getElementById("empty-cart-msg");
  if(emptyMsg){
    emptyMsg.remove();
  }

  let productBox = document.createElement("div");
  productBox.className = "m-2 p-2 border-2 border-solid"

  let title = document.createElement("h1");
  title.innerText = product.title;
  title.className = "bg-red-300";

  let productStock = document.createElement("h3");
  productStock.innerText = `Stock: ${product.stock}`;

  let productPrice = document.createElement("h3");
  productPrice.innerText = `$ ${product.price}`;

  let countSpan = document.createElement("h3");
  countSpan.innerText = `Count: ${product.count}`;
  countSpan.id = `count-${product.Id}`;

  let countControls = document.createElement("div");
  countControls.className = "flex items-center gap-2 m-1";

  let decreaseBtn = document.createElement("button");
  decreaseBtn.innerText = "-";
  decreaseBtn.className = "px-2 border-2 border-solid";
  decreaseBtn.addEventListener('click', () => {
    decreaseCount(product.Id);
  });

  let increaseBtn = document.createElement("button");
  increaseBtn.innerText = "+";
  increaseBtn.className = "px-2 border-2 border-solid";
  increaseBtn.addEventListener('click', () => {
    increaseCount(product.Id);
  });

  countControls.appendChild(decreaseBtn);
  countControls.appendChild(countSpan);
  countControls.appendChild(increaseBtn);

  let removeFromCart = document.createElement("button")
  removeFromCart.innerText = "REMOVE";
  removeFromCart.className = "m-1 p-1 border-2 border-solid";
  removeFromCart.addEventListener('click', () => {
  products = products.filter(p => p.Id !== product.Id);
  saveToLocalStorage(products);
  productBox.remove();

  if(products.length === 0){
    cartBox.innerHTML = "<h2 id='empty-cart-msg' class='m-2 p-2'>No products in cart</h2>";
  }
  });

  productBox.appendChild(title);
  productBox.appendChild(productStock);
  productBox.appendChild(productPrice);
  productBox.appendChild(countSpan);
  productBox.appendChild(countControls);
  productBox.appendChild(removeFromCart);
  
  cartBox.appendChild(productBox);
}

function saveToLocalStorage(products){
localStorage.setItem("PRODUCTS", JSON.stringify(products));
}

function getFromLocalStorage(){
  let storedData = JSON.parse(localStorage.getItem("PRODUCTS"));
  return storedData;
}

products = getFromLocalStorage();
if(products == null)
{
  products = [];
}
else{
  cartProductFromLocalStorage(products);
}

function cartProductFromLocalStorage(products){
  products.forEach(product => {
  renderCartItem(product);

  });
}

function increaseCount(productId)
{
  let product = products.find(p => p.Id === productId);
  if(!product) return;

  if(product.count >= product.stock){
    alert("out of stock");
    return;
  }

  product.count++;
  saveToLocalStorage(products);
  document.getElementById(`count-${productId}`).innerText = `Count: ${product.count}`;
}

function decreaseCount(productId)
{
  let product = products.find(p => p.Id === productId);
  if(!product) return;

  if(product.count <= 1){
    return; // won't go below 1, use REMOVE button instead
  }

  product.count--;
  saveToLocalStorage(products);
  document.getElementById(`count-${productId}`).innerText = `Count: ${product.count}`;
}

let proceedDiv = document.createElement("div");
proceedDiv.className = "m-2 hidden";

let proceedBtn = document.createElement("button");
proceedBtn.innerText = "PROCEED PAYMENT";
proceedBtn.className = "m-2 p-2 border-2 border-solid bg-green-300";
proceedBtn.addEventListener('click', () => {
  if(products.length === 0){
    alert("Cart is empty");
    return;
  }
  cartBox.innerHTML = "";
  window.location.href = "payment.html";
});

proceedDiv.appendChild(proceedBtn);
mainFrame.appendChild(proceedDiv);

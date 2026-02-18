const itemsCenter =  document.getElementById("items-center");
const subtotalEl = document.getElementById("subtotal");
const totalAmountEl = document.getElementById("totalAmount");
const checkoutBtn = document.getElementById("checkout-btn");
const basketEl = document.querySelector("#basket");
const footerEl = document.querySelector("footer");
const cartList = document.querySelectorAll("#cart");
const emptyListEl = document.querySelector("#empty-list");
cartList.forEach((item) => {
  const minusBtn = item.querySelector("#minus-btn");
  const addBtn = item.querySelector("#plus-btn");
  const removeBtn = item.querySelector("#remove-btn");
  const counterEl = item.querySelector("#counter");
  const priceEl = item.querySelector("#price");
  const totalPrice = item.querySelector("#total-item-price");

  minusBtn.addEventListener("click", () => {
    let count = Number(counterEl.textContent.trim());
    let price = Number(priceEl.textContent.replace("$", ""));
    let subtotal = Number(subtotalEl.textContent.replace('$',''));
    let totalAmount = Number((totalAmountEl.textContent.replace('$','')));
    if (count > 1) {
      counterEl.textContent = count - 1;
      let total = Number(counterEl.textContent) * price;
      totalPrice.textContent = total.toFixed(2);
      subtotalEl.textContent= `$ ${(subtotal-price).toFixed(2)}` ;
      totalAmountEl.textContent = `$ ${(totalAmount-price).toFixed(2)}`;
    }
  });

  addBtn.addEventListener("click", () => {
    let count = Number(counterEl.textContent);
    let price = Number(priceEl.textContent.replace("$", "").trim());
        let subtotal = Number(subtotalEl.textContent.replace('$',''));
            let totalAmount = Number((totalAmountEl.textContent.replace('$','')));
    if (count <20) {
      counterEl.textContent = count + 1;
      let total = Number(counterEl.textContent) * price;
      totalPrice.textContent = total.toFixed(2);
     subtotalEl.textContent= `$ ${(subtotal+price).toFixed(2)}` ;
     totalAmountEl.textContent = `$ ${(totalAmount+price).toFixed(2)}`;
    }
  });

  removeBtn.addEventListener('click' , ()=>{
    item.remove();
    itemsCenter.textContent = basketEl.children.length+'  items';
     if(basketEl.children.length === 0){
     emptyListEl.classList.remove("hidden");
     emptyListEl.classList.add("flex");
     footerEl.remove();
    }
  });

});





let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({ name, price });
  total += price;
  updateCart();
}

function updateCart() {
  let list = document.getElementById("cart-items");
  let totalEl = document.getElementById("total");

  list.innerHTML = "";

  cart.forEach((item, index) => {
    let li = document.createElement("li");
    li.textContent = item.name + " - KSh " + item.price;
    li.onclick = () => removeItem(index);
    list.appendChild(li);
  });

  totalEl.textContent = total;
}

function removeItem(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  updateCart();
}

function checkout() {
  document.getElementById("checkout").classList.remove("hidden");
}

function placeOrder() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let location = document.getElementById("location").value;

  if (!name || !phone || !location) {
    alert("Please fill all details");
    return;
  }

  alert(
`🪑 ORDER CONFIRMED - FRANK'S FURNITURE

Name: ${name}
Phone: ${phone}
Location: ${location}

Items:
${cart.map(i => i.name + " - KSh " + i.price).join("\n")}

Total: KSh ${total}

📞 +254796480582
📧 mainafrancis29487@gmail.com`
  );

  cart = [];
  total = 0;
  updateCart();

  document.getElementById("checkout").classList.add("hidden");
}
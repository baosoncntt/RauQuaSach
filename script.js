// Kiểm tra đăng nhập
if (localStorage.getItem("loggedIn") !== "true") {
  window.location.href = "login.html";
}

// Danh sách sản phẩm mặc định (dùng ảnh nội bộ)
let products = JSON.parse(localStorage.getItem("products")) || [
{ name: "Rau muống", price: 8000, image: "images/raumuong.jpg", type: "Rau" },
{ name: "Rau cải", price: 10000, image: "images/raucai.jpg", type: "Rau" },
{ name: "Rau dền", price: 7000, image: "images/rauden.jpg", type: "Rau" },
{ name: "Dưa hấu", price: 15000, image: "images/duahau.jpg", type: "Quả" },
{ name: "Táo", price: 12000, image: "images/tao.jpg", type: "Quả" },
{ name: "Cam", price: 11000, image: "images/cam.jpg", type: "Quả" }
];

// Giỏ hàng
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Hiển thị danh sách sản phẩm
function renderProducts() {
  const list = document.getElementById("productList");
  list.innerHTML = "";
  products.forEach((p, i) => {
    list.innerHTML += `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}">
        <h4>${p.name}</h4>
        <p>${p.price.toLocaleString()} VNĐ</p>
        <button onclick="addToCart(${i})">🛒 Thêm vào giỏ</button>
        <button onclick="editProduct(${i})">✏️ Sửa</button>
        <button onclick="deleteProduct(${i})" class="delete">🗑️ Xóa</button>
      </div>
    `;
  });
  renderCart();
}

// Lưu sản phẩm (thêm/sửa)
function saveProduct() {
  const id = document.getElementById("productId").value;
  const name = document.getElementById("productName").value.trim();
  const price = document.getElementById("productPrice").value;
  const image = document.getElementById("productImage").value.trim();

  if (!name || !price || !image) {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  if (id === "") {
    products.push({ name, price: Number(price), image });
  } else {
    products[id] = { name, price: Number(price), image };
  }

  localStorage.setItem("products", JSON.stringify(products));
  clearForm();
  renderProducts();
}

// Xóa sản phẩm
function deleteProduct(index) {
  if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    renderProducts();
  }
}

// Sửa sản phẩm
function editProduct(index) {
  const p = products[index];
  document.getElementById("productId").value = index;
  document.getElementById("productName").value = p.name;
  document.getElementById("productPrice").value = p.price;
  document.getElementById("productImage").value = p.image;
}

// Xóa form
function clearForm() {
  document.getElementById("productId").value = "";
  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productImage").value = "";
}

// 🛒 Thêm vào giỏ hàng
function addToCart(index) {
  const item = products[index];
  const existing = cart.find(c => c.name === item.name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// 🧺 Hiển thị giỏ hàng
function renderCart() {
  let cartBox = document.getElementById("cartBox");
  if (!cartBox) {
    cartBox = document.createElement("div");
    cartBox.id = "cartBox";
    cartBox.className = "cart-box";
    document.querySelector(".container").appendChild(cartBox);
  }

  if (cart.length === 0) {
    cartBox.innerHTML = "<h3>🛒 Giỏ hàng trống</h3>";
    return;
  }

  let html = "<h3>🛍️ Giỏ hàng</h3>";
  let total = 0;

  cart.forEach((c, i) => {
    total += c.price * c.quantity;
    html += `
      <div class="cart-item">
        <span>${c.name} (${c.quantity})</span>
        <span>${(c.price * c.quantity).toLocaleString()}đ</span>
        <button onclick="removeFromCart(${i})">Xóa</button>
      </div>
    `;
  });

  html += `<h4>Tổng: ${total.toLocaleString()} VNĐ</h4>`;
  html += `<button onclick="clearCart()">🧾 Thanh toán</button>`;
  cartBox.innerHTML = html;
}

// Xóa sản phẩm khỏi giỏ
function removeFromCart(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Xóa toàn bộ giỏ hàng
function clearCart() {
  if (confirm("Xác nhận thanh toán và làm trống giỏ hàng?")) {
    cart = [];
    localStorage.removeItem("cart");
    renderCart();
  }
}

// Đăng xuất
document.getElementById("logoutBtn").onclick = () => {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
};

renderProducts();

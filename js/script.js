// === BÀI 1: Danh sách sản phẩm ===
const products = [
    { id: 2, name: "MacBook Air M2", price: "26.990.000đ", img: "https://cdn.tgdd.vn/Products/Images/44/282827/apple-macbook-air-m2-2022-01-750x500.jpg" },
    { id: 3, name: "Samsung Galaxy S24", price: "22.990.000đ", img: "https://product.hstatic.net/200000409445/product/8_4b2764a4bfce45e6a129cd20d1a8173e_master.jpg" },
    { id: 4, name: "Tai nghe AirPods Pro", price: "6.490.000đ", img: "https://cdn2.fptshop.com.vn/unsafe/564x0/filters:quality(80)/Uploads/images/2015/Tin-Tuc/AnhNQ/02/Mo-ta-san-pham-tai-nghe-khong-day-apple-airpods-pro-1.JPG" },
    { id: 5, name: "iPad Pro 2024", price: "32.990.000đ", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqYaRRyvnPE2XnvsHv0UO9ONY7zNd_206jOQ&s" },
    { id: 6, name: "Apple Watch Ultra", price: "19.990.000đ", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzvwQG8PwtoD4vNX3uTbBTlGkM3H8ejpmMaw&s" }
  ];
  
  function renderProducts(list) {
    const container = document.getElementById("productList");
    const notFound = document.getElementById("notFound");
    if (!container) return;
  
    if (list.length === 0) {
      notFound.style.display = "block";
      container.innerHTML = "";
      return;
    }
    notFound.style.display = "none";
  
    container.innerHTML = list.map(p => `
      <div class="card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p><strong>${p.price}</strong></p>
      </div>
    `).join("");
  }
  
  document.getElementById("searchInput")?.addEventListener("input", function(e) {
    // Bảo vệ: loại bỏ ký tự nguy hiểm, chuẩn hóa chuỗi
    const query = e.target.value.trim().toLowerCase().replace(/[<>]/g, "");
    const filtered = products.filter(p => p.name.toLowerCase().includes(query));
    renderProducts(filtered);
  });
  
  if (document.getElementById("productList")) renderProducts(products);
  
  // === BÀI 2: Form đăng ký ===
  document.getElementById("registerForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const terms = document.getElementById("terms").checked;
    const msg = document.getElementById("message");
  
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return msg.textContent = "Email không hợp lệ!", msg.className = "error";
  
    // Validate password
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passRegex.test(password)) return msg.textContent = "Mật khẩu ít nhất 8 ký tự, có hoa, thường, số!", msg.className = "error";
  
    if (!terms) return msg.textContent = "Bạn phải đồng ý điều khoản!", msg.className = "error";
  
    // Lưu vào LocalStorage (mã hóa nhẹ bằng btoa - chỉ để minh hoạ)
    const user = { name, email, password: btoa(password), registeredAt: new Date().toISOString() };
    localStorage.setItem("user", JSON.stringify(user));
  
    msg.textContent = "Đăng ký thành công! Dữ liệu đã được lưu.";
    msg.className = "success";
    this.reset();
  });
  
  // === BÀI 3: Countdown Timer ===
  let timerInterval = null;
  const totalSeconds = 10 * 60;
  
  function formatTime(seconds) {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  }
  
  function startTimer() {
    clearInterval(timerInterval);
    let timeLeft = totalSeconds;
    const timerEl = document.getElementById("timer");
  
    timerEl.textContent = formatTime(timeLeft);
    timerEl.classList.remove("low-time");
  
    timerInterval = setInterval(() => {
      timeLeft--;
      timerEl.textContent = formatTime(timeLeft);
  
      if (timeLeft <= 60) timerEl.classList.add("low-time");
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        document.getElementById("modal").style.display = "flex";
      }
    }, 1000);
  }
  
  function closeModal() {
    document.getElementById("modal").style.display = "none";
  }
  
  // Tự động chạy khi vào trang bài 3
  if (document.getElementById("timer")) startTimer();
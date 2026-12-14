
// DANH SÁCH SẢN PHẨM
const products = [
    {
        id: 1,
        name: "iPhone 16",
        price: "22.000.000đ",
        image: "https://picsum.photos/seed/iphone/500/350",
        description: "Điện thoại Apple với thiết kế hiện đại và hiệu năng mạnh mẽ."
    },
    {
        id: 2,
        name: "MacBook Air M3",
        price: "25.000.000đ",
        image: "https://picsum.photos/seed/macbook/500/350",
        description: "Laptop mỏng nhẹ, phù hợp học tập và làm việc."
    },
    {
        id: 3,
        name: "Samsung Galaxy S25",
        price: "20.000.000đ",
        image: "https://picsum.photos/seed/samsung/500/350",
        description: "Điện thoại Samsung với màn hình sắc nét."
    },
    {
        id: 4,
        name: "AirPods Pro",
        price: "5.000.000đ",
        image: "https://picsum.photos/seed/airpods/500/350",
        description: "Tai nghe không dây với khả năng chống ồn."
    },
    {
        id: 5,
        name: "iPad Air",
        price: "15.000.000đ",
        image: "https://picsum.photos/seed/ipad/500/350",
        description: "Máy tính bảng phục vụ học tập và giải trí."
    },
    {
        id: 6,
        name: "Apple Watch",
        price: "8.000.000đ",
        image: "https://picsum.photos/seed/watch/500/350",
        description: "Đồng hồ thông minh với nhiều tính năng tiện ích."
    },
    {
        id: 7,
        name: "Bàn phím cơ",
        price: "1.500.000đ",
        image: "https://picsum.photos/seed/keyboard/500/350",
        description: "Bàn phím cơ dành cho làm việc và chơi game."
    },
    {
        id: 8,
        name: "Chuột Logitech",
        price: "800.000đ",
        image: "https://picsum.photos/seed/mouse/500/350",
        description: "Chuột máy tính thiết kế tiện dụng."
    }
];

// BIẾN GIỎ HÀNG
let cartCount = 0;

// TẠO COMPONENT SẢN PHẨM
function ProductCard(product) {
    return `
        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">
                <h3>${product.name}</h3>

                <p class="product-price">
                    ${product.price}
                </p>

                <button class="product-button"
                    onclick="openModal(${product.id})">
                    Xem chi tiết
                </button>
            </div>

        </div>
    `;
}

// HIỂN THỊ SẢN PHẨM
function renderProducts() {
    let html = "";

    products.forEach(function(product) {
        html += ProductCard(product);
    });

    document.getElementById("productList").innerHTML = html;
}

// MỞ MODAL
function openModal(id) {
    const product = products.find(function(p) {
        return p.id === id;
    });

    if (!product) return;

    document.getElementById("modalInfo").innerHTML = `
        <img class="modal-image"
            src="${product.image}"
            alt="${product.name}">

        <h2>${product.name}</h2>

        <p class="modal-price">${product.price}</p>

        <p>${product.description}</p>

        <br>

        <button class="product-button"
            onclick="addToCart()">
            Thêm vào giỏ hàng
        </button>
    `;

    document.getElementById("productModal").style.display = "flex";
}

// ĐÓNG MODAL
function closeModal() {
    document.getElementById("productModal").style.display = "none";
}

// ĐÓNG MODAL KHI NHẤN NÚT X
document.getElementById("closeModal").addEventListener("click", closeModal);

// ĐÓNG MODAL KHI NHẤN RA BÊN NGOÀI
document.getElementById("productModal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeModal();
    }
});

// ĐÓNG MODAL BẰNG PHÍM ESC
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeModal();
    }
});

// THÊM VÀO GIỎ HÀNG
function addToCart() {
    cartCount++;

    document.getElementById("cartCount").textContent = cartCount;

    closeModal();

    alert("Đã thêm sản phẩm vào giỏ hàng!");
}

// CHẠY WEBSITE
renderProducts();
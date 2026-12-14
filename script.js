
// DANH SÁCH SẢN PHẨM
const products = [
    {
        id: 1,
        name: "iPhone 16",
        price: "22.000.000đ",
        image: "https://object.pscloud.io/cms/cms/Photo/img_0_77_6099_0_1_yB8p0m.jpg",
        description: "Điện thoại Apple với thiết kế hiện đại và hiệu năng mạnh mẽ."
    },
    {
        id: 2,
        name: "MacBook Air M3",
        price: "25.000.000đ",
        image: "https://images.kabum.com.br/produtos/fotos/sync_mirakl/705002/xlarge/Macbook-Air-A3113-Mcbk4ll-2024-13-6-M3-16gb-Ram-256gb-SSD-Midnight_1755904185.png",
        description: "Laptop mỏng nhẹ, phù hợp học tập và làm việc."
    },
    {
        id: 3,
        name: "Samsung Galaxy S25",
        price: "20.000.000đ",
        image: "https://pb.telo24.ee/api/files/vkk5rigdvft8lyf/cwbt2dces9nnqpl/samsung_galaxy_s25_silver_shadow_jz47l95s15.png",
        description: "Điện thoại Samsung với màn hình sắc nét."
    },
    {
        id: 4,
        name: "AirPods Pro",
        price: "5.000.000đ",
        image: "https://www.macfactory.in/cdn/shop/products/20897-wireless-headphones-for-apple-airpods-pro-1_1200x1200_crop_center.jpg?v=1642088645",
        description: "Tai nghe không dây với khả năng chống ồn."
    },
    {
        id: 5,
        name: "iPad Air",
        price: "15.000.000đ",
        image: "https://cdn.mediamart.vn/images/product/apple-ipad-air-m3-11-wifi-512g-starlight_2ded86e4.webp",
        description: "Máy tính bảng phục vụ học tập và giải trí."
    },
    {
        id: 6,
        name: "Apple Watch",
        price: "8.000.000đ",
        image: "https://ennap.com/cdn/shop/files/2_0c6ecac5-2ad8-4d53-b2e8-4c5b6e83d217.png?v=1728227445&width=3280",
        description: "Đồng hồ thông minh với nhiều tính năng tiện ích."
    },
    {
        id: 7,
        name: "Bàn phím cơ",
        price: "1.500.000đ",
        image: "https://multimedia.bbycastatic.ca/multimedia/products/500x500/174/17458/17458748.jpeg",
        description: "Bàn phím cơ dành cho làm việc và chơi game."
    },
    {
        id: 8,
        name: "Chuột Logitech",
        price: "800.000đ",
        image: "https://www.ryans.com/storage/products/main/logitech-b100-optical-usb-21624705719.webp",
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
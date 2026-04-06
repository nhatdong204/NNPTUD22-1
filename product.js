// ====== CÂU 1: Khai báo constructor function Product ======
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

console.log("✅ Câu 1: Đã khai báo constructor function Product\n");

// ====== CÂU 2: Khởi tạo mảng products ======
const products = [
    new Product(1, "iPhone 15", 28000000, 10, "Điện thoại", true),
    new Product(2, "Samsung Galaxy S24", 22000000, 5, "Điện thoại", true),
    new Product(3, "Tai nghe AirPods Pro", 6500000, 20, "Phụ kiện", true),
    new Product(4, "Laptop Dell XPS 15", 42000000, 3, "Máy tính", true),
    new Product(5, "Chuột không dây Logitech", 850000, 0, "Phụ kiện", false),
    new Product(6, "Bàn phím cơ", 2500000, 8, "Phụ kiện", true),
    new Product(7, "MacBook Pro M3", 55000000, 2, "Máy tính", true),
    new Product(8, "Apple Watch Series 9", 12000000, 15, "Đồng hồ thông minh", true)
];

console.log("✅ Câu 2: Đã tạo mảng products với " + products.length + " sản phẩm:");
console.table(products);
console.log("\n");

// ====== CÂU 3: Tạo mảng mới chỉ chứa name, price ======
const simplifiedProducts = products.map(product => ({
    name: product.name,
    price: product.price
}));
console.log("✅ Câu 3: Mảng chỉ chứa name và price:");
console.table(simplifiedProducts);
console.log("\n");

// ====== CÂU 4: Lọc sản phẩm còn hàng trong kho ======
const availableProducts = products.filter(product => product.quantity > 0);
console.log("✅ Câu 4: Sản phẩm còn hàng trong kho (" + availableProducts.length + " sản phẩm):");
console.table(availableProducts);
console.log("\n");

// ====== CÂU 5: Kiểm tra sản phẩm có giá trên 30.000.000 ======
const hasExpensiveProduct = products.some(product => product.price > 30000000);
console.log("✅ Câu 5: Có sản phẩm giá trên 30.000.000 không? " + 
    (hasExpensiveProduct ? "CÓ" : "KHÔNG"));
console.log("\n");

// ====== CÂU 6: Kiểm tra tất cả sản phẩm "Phụ kiện" có đang bán không ======
const accessories = products.filter(product => product.category === "Phụ kiện");
const allAccessoriesAvailable = accessories.every(product => product.isAvailable === true);
console.log("✅ Câu 6: Tất cả sản phẩm 'Phụ kiện' đang được bán? " + 
    (allAccessoriesAvailable ? "CÓ" : "KHÔNG"));
console.log("Số lượng phụ kiện: " + accessories.length);
console.log("\n");

// ====== CÂU 7: Tính tổng giá trị kho hàng ======
const totalInventoryValue = products.reduce((total, product) => {
    return total + (product.price * product.quantity);
}, 0);
console.log("✅ Câu 7: Tổng giá trị kho hàng: " + 
    totalInventoryValue.toLocaleString('vi-VN') + " VND");
console.log("\n");

// ====== CÂU 8: Duyệt mảng bằng for...of ======
console.log("✅ Câu 8: Duyệt mảng bằng for...of:");
console.log("TÊN SẢN PHẨM - DANH MỤC - TRẠNG THÁI");
console.log("=" .repeat(50));
for (const product of products) {
    const status = product.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(`${product.name} - ${product.category} - ${status}`);
}
console.log("\n");

// ====== CÂU 9: Dùng for...in ======
console.log("✅ Câu 9: Dùng for...in để in thuộc tính và giá trị:");
console.log("Thông tin sản phẩm đầu tiên trong mảng:");
for (const key in products[0]) {
    console.log(`${key}: ${products[0][key]}`);
}
console.log("\n");

// ====== CÂU 10: Danh sách sản phẩm đang bán và còn hàng ======
const sellingProducts = products
    .filter(product => product.isAvailable && product.quantity > 0)
    .map(product => product.name);
console.log("✅ Câu 10: Danh sách sản phẩm đang bán và còn hàng (" + 
    sellingProducts.length + " sản phẩm):");
sellingProducts.forEach((productName, index) => {
    console.log(`${index + 1}. ${productName}`);
});
console.log("\n");

// ====== TỔNG KẾT ======
console.log("=" .repeat(60));
console.log("🎯 TỔNG KẾT KẾT QUẢ:");
console.log("=" .repeat(60));
console.log("1. Đã khai báo constructor function Product");
console.log("2. Đã tạo mảng với " + products.length + " sản phẩm, thuộc " + 
    [...new Set(products.map(p => p.category))].length + " danh mục khác nhau");
console.log("3. Mảng đơn giản có " + simplifiedProducts.length + " phần tử");
console.log("4. Có " + availableProducts.length + " sản phẩm còn hàng");
console.log("5. Có sản phẩm trên 30 triệu: " + (hasExpensiveProduct ? "CÓ" : "KHÔNG"));
console.log("6. Tất cả phụ kiện đang bán: " + (allAccessoriesAvailable ? "CÓ" : "KHÔNG"));
console.log("7. Tổng giá trị kho: " + totalInventoryValue.toLocaleString('vi-VN') + " VND");
console.log("8. Đã duyệt mảng bằng for...of");
console.log("9. Đã duyệt đối tượng bằng for...in");
console.log("10. Có " + sellingProducts.length + " sản phẩm đang bán và còn hàng");
console.log("=" .repeat(60));
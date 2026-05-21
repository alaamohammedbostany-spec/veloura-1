// ======================================================
// VELOURA ATELIER - PROFESSIONAL CORE SYSTEM
// ======================================================

// ================= PAGE LOADED INITIALIZATION =================
document.addEventListener("DOMContentLoaded", function () {
    console.log("Veloura Atelier System Loaded ✔");

    // تشغيل العداد وتحديث السلة فور تحميل الصفحة
    updateCartCount();
    displayCart();
    
    // ربط أكشن إرسال فورم الـ Checkout في حال وجوده بالصفحة
    initCheckoutForm();
});

// ======================================================
// CART SYSTEM (LOCAL STORAGE INTERACTION)
// ======================================================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================= ADD TO CART =================
function addToCart(name, price, image) {
    cart.push({
        name: name,
        price: Number(price),
        image: image
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    showNotification(`Added "${name}" to your cart ✔`);
}

// ================= DISPLAY CART ITEMS (BOOTSTRAP ADAPTIVE) =================
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    if (!cartItems) return;

    cartItems.innerHTML = "";
    let total = 0;

    // حالة العربة فارغة
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center py-5">
                <span class="fs-1 d-block mb-3">🛍</span>
                <p class="text-muted mb-0">Your shopping cart is currently empty.</p>
            </div>
        `;
        if (totalElement) {
            totalElement.innerText = "0 EGP";
        }
        return;
    }

    // عرض المنتجات بتصميم صفوف فخم ومتناسق ومحمي ضد تشوه الصور
    cart.forEach((item, index) => {
        total += Number(item.price);

        cartItems.innerHTML += `
        <div class="d-flex align-items-center justify-content-between border-bottom py-3 flex-column flex-sm-row gap-3">
            <div class="d-flex align-items-center gap-3 flex-column flex-sm-row text-center text-sm-start w-100">
                <div class="border overflow-hidden bg-light flex-shrink-0 mx-auto mx-sm-0" style="width: 70px; height: 95px;">
                    <img src="${item.image}" alt="${item.name}" class="w-100 h-100" style="object-fit: cover;">
                </div>
                <div>
                    <h5 class="h6 mb-1 fw-bold text-dark" style="font-family: 'Playfair Display', serif;">${item.name}</h5>
                    <small class="text-muted d-block mb-1">Standard Atelier Fit</small>
                    <span class="fw-semibold text-dark d-sm-none">${item.price.toLocaleString()} EGP</span>
                </div>
            </div>
            <div class="d-flex align-items-center justify-content-between justify-content-sm-end gap-4 w-100 w-sm-auto">
                <span class="fw-semibold text-dark d-none d-sm-block text-nowrap">${item.price.toLocaleString()} EGP</span>
                <button onclick="removeItem(${index})" class="btn btn-sm btn-link text-danger text-decoration-none p-0 text-uppercase tracking-wider small fw-medium" style="font-size: 11px;">
                    Remove
                </button>
            </div>
        </div>
        `;
    });

    if (totalElement) {
        totalElement.innerText = total.toLocaleString() + " EGP";
    }
}

// ================= REMOVE ITEM FROM CART =================
function removeItem(index) {
    const itemTarget = cart[index];
    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    updateCartCount();
    
    if (itemTarget) {
        showNotification(`Removed "${itemTarget.name}" ✖`);
    }
}

// ================= UPDATE NAVBAR CART BADGE (PRECISE MATCHING) =================
function updateCartCount() {
    // يستهدف الـ badge الموحد المكتوب داخل صفحات الـ HTML المحدثة
    const badges = document.querySelectorAll(".cart-count");
    
    badges.forEach(badge => {
        if (badge) {
            badge.innerText = cart.length;
            
            // إخفاء الشارة أو التنبيه إذا كانت العربة فارغة تماماً
            if (cart.length === 0) {
                badge.style.display = "none";
            } else {
                badge.style.display = "inline-block";
            }
        }
    });
}

// ================= ACTION: INTERACT WITH CHECKOUT PAGE =================
function checkout() {
    if (cart.length === 0) {
        showNotification("Your cart is empty! Add items first.");
        return;
    }
    window.location.href = "checkout.html";
}

// ================= SUBMIT CHECKOUT FORM HANDLING =================
function initCheckoutForm() {
    const checkoutForm = document.querySelector(".checkout-form");
    if (!checkoutForm) return;

    checkoutForm.addEventListener("submit", function (e) {
        e.preventDefault(); // منع إعادة تحميل الصفحة الافتراضي
        
        // تفريغ العربة بعد نجاح الطلب
        cart = [];
        localStorage.removeItem("cart");
        updateCartCount();

        // إشعار مستخدم أنيق بنجاح العملية
        showNotification("Order Confirmed! Thank you for choosing Veloura ✔");

        // توجيه العميل لصفحة رئيسية أو صفحة نجاح بعد ثانيتين
        setTimeout(() => {
            window.location.href = "index.html";
        }, 2000);
    });
}

// ======================================================
// CUSTOM NOTIFICATION SYSTEM (TOAST NOTIFICATIONS)
// ======================================================
function showNotification(message) {
    // إنشاء عنصر التنبيه ديناميكياً بتنسيق متناسق وعصري للغاية
    const notification = document.createElement("div");
    
    // تطبيق ستايل أنيق ومباشر يتلاءم مع الأتيليه بدون الاعتماد الكلي على ملف خارجي
    notification.innerText = message;
    Object.assign(notification.style, {
        position: "fixed",
        bottom: "30px",
        right: "30px",
        backgroundColor: "#111111",
        color: "#ffffff",
        padding: "12px 24px",
        fontSize: "13px",
        fontFamily: "'Poppins', sans-serif",
        textTransform: "uppercase",
        letterSpacing: "1px",
        zIndex: "9999",
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        opacity: "0",
        transform: "translateY(20px)",
        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        pointerEvents: "none"
    });

    document.body.appendChild(notification);

    // تفعيل تأثير الظهور (Fade & Slide in)
    setTimeout(() => {
        notification.style.opacity = "1";
        notification.style.transform = "translateY(0)";
    }, 50);

    // تفعيل تأثير الاختفاء والمسح التلقائي بعد ثانيتين ونصف
    setTimeout(() => {
        notification.style.opacity = "0";
        notification.style.transform = "translateY(15px)";
        setTimeout(() => {
            notification.remove();
        }, 400);
    }, 2500);
}
// دالة لتحديث عداد السلة في جميع صفحات الموقع فور التحميل
function updateGlobalCartCount() {
    // جلب بيانات السلة من الـ LocalStorage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // حساب إجمالي عدد القطع في السلة
    const totalItems = cart.reduce((total, item) => total + (item.quantity || 1), 0);
    
    // البحث عن عنصر العداد وتحديثه في أي صفحة
    const cartCountElements = document.querySelectorAll('.cart-count, #cartCountGlobal');
    cartCountElements.forEach(element => {
        if (element) {
            element.textContent = totalItems;
        }
    });
}

// تشغيل الدالة تلقائياً بمجرد تحميل أي صفحة بالكامل
document.addEventListener('DOMContentLoaded', () => {
    updateGlobalCartCount();
});

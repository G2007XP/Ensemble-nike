// معالجة نموذج الطلب
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // جمع البيانات من النموذج
    const fullName = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const color = document.querySelector('input[name="color"]:checked').value;
    const size = document.getElementById('size').value;
    const city = document.getElementById('city').value.trim();
    const district = document.getElementById('district').value.trim();
    const street = document.getElementById('street').value.trim();
    const buildingNumber = document.getElementById('buildingNumber').value.trim();
    const additionalDetails = document.getElementById('additionalDetails').value.trim();

    // التحقق من صحة رقم الهاتف
    if (!isValidPhone(phone)) {
        alert('الرجاء إدخال رقم هاتف صحيح');
        return;
    }

    // بناء رسالة واتساب
    const message = buildWhatsAppMessage(
        fullName,
        phone,
        color,
        size,
        city,
        district,
        street,
        buildingNumber,
        additionalDetails
    );

    // إرسال الرسالة عبر واتساب
    sendToWhatsApp(phone, message);
});

// Mobile Menu Functionality
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.nav-mobile');
const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
const mobileMenuLinks = document.querySelectorAll('.nav-mobile a');

// Open mobile menu
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        mobileMenuOverlay.classList.toggle('active');
        document.body.style.overflow = 'hidden';
    });
}

// Close mobile menu when clicking overlay
if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener('click', function() {
        mobileMenuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
        this.classList.remove('active');
        document.body.style.overflow = '';
    });
}

// Close mobile menu when clicking a link
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', function() {
        mobileMenuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close mobile menu on window resize to desktop
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        mobileMenuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// دالة التحقق من صحة رقم الهاتف
function isValidPhone(phone) {
    // تقبل أرقام من 9 إلى 15 رقم
    const phoneRegex = /^\d{9,15}$/;
    return phoneRegex.test(phone.replace(/[^\d]/g, ''));
}

// دالة بناء رسالة واتساب
function buildWhatsAppMessage(fullName, phone, color, size, city, district, street, buildingNumber, additionalDetails) {
    const fullAddress = `${city} - ${district} - ${street} - ${buildingNumber}`;
    const addressWithDetails = additionalDetails ? `${fullAddress}\n(${additionalDetails})` : fullAddress;

    const message = `
🛍️ *طلب جديد - طقم ملابس Nike*

📋 *البيانات الشخصية:*
👤 الاسم: ${fullName}
📱 الهاتف: ${phone}

🎨 *اختيار المنتج:*
🌈 اللون: ${color}
📏 المقاس: ${size}

📍 *عنوان التوصيل الكامل:*
${addressWithDetails}

---
تم الطلب عبر صفحة الويب ✅
    `.trim();

    return message;
}

// رقم واتساب البائع
const SELLER_WHATSAPP = '212699230061'; // رقم البائع

// دالة إرسال الرسالة إلى واتساب
function sendToWhatsApp(phone, message) {
    // ترميز الرسالة للـ URL
    const encodedMessage = encodeURIComponent(message);

    // بناء رابط واتساب لإرسال الرسالة إلى رقم البائع
    const whatsappLink = `https://wa.me/${SELLER_WHATSAPP}?text=${encodedMessage}`;

    // فتح واتساب في نافذة جديدة
    window.open(whatsappLink, '_blank');

    // عرض رسالة نجاح
    showSuccessMessage();
}

// دالة عرض رسالة النجاح
function showSuccessMessage() {
    // إنشاء عنصر الرسالة
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <div class="success-content">
            <h3>✅ تم إرسال الطلب بنجاح!</h3>
            <p>سيتم فتح واتساب لإكمال طلبك. الرجاء الانتظار...</p>
        </div>
    `;

    // إضافة الرسالة إلى الصفحة
    document.body.appendChild(successDiv);

    // تمرير بيانات النموذج
    setTimeout(() => {
        // مسح البيانات والرسالة
        document.getElementById('orderForm').reset();
        successDiv.remove();
    }, 3000);
}

// إضافة تأثيرات التركيز على حقول الإدخال
const inputs = document.querySelectorAll('input[type="text"], input[type="tel"], select, textarea');
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
    });
});

// معالجة تنسيق رقم الهاتف تلقائياً
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', function(e) {
    // إزالة كل الأحرف غير الرقمية
    let value = e.target.value.replace(/[^\d]/g, '');
    
    // الحد الأقصى من الأرقام
    if (value.length > 15) {
        value = value.slice(0, 15);
    }
    
    e.target.value = value;
});

// معالجة المقاس المختار
const sizeSelect = document.getElementById('size');
sizeSelect.addEventListener('change', function() {
    if (this.value) {
        console.log('تم اختيار المقاس:', this.value);
    }
});

// معالجة اللون المختار
const colorRadios = document.querySelectorAll('input[name="color"]');
colorRadios.forEach(radio => {
    radio.addEventListener('change', function() {
        console.log('تم اختيار اللون:', this.value);
    });
});

// التمرير السلس للأقسام
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

console.log('✅ سكريبت الصفحة تم تحميله بنجاح');

document.addEventListener('DOMContentLoaded', () => {
    // ===============================================
    // 1. تعريف العناصر والمتغيرات الأساسية
    // ===============================================

    // عناصر السلايدر (عرض المنتجات)
    const sliderContainer = document.querySelector('.slider-container');
    const cards = document.querySelectorAll('.wallet-card');
    const detailsButtons = document.querySelectorAll('.details-button');
    const dots = document.querySelectorAll('.dot');
    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next');
    let currentIndex = 0;
    const totalCards = cards.length;

    // عناصر واجهة التفاصيل
    const detailsView = document.getElementById('details-view');
    const backButton = document.getElementById('back-to-slider');
    const detailsTitle = document.getElementById('details-product-title');
    const detailsVideo = document.getElementById('details-video');
    const previewImgs = document.querySelectorAll('.preview-img');
    const whatsappBtn = document.getElementById('whatsapp-btn');
    const messengerBtnJS = document.getElementById('messenger-btn-js'); 
    const productFeaturesContainer = document.getElementById('product-features'); 
    
    // عناصر Lightbox الجديدة (لتكبير الصور والفيديو)
    const lightboxModal = document.getElementById('lightbox-modal');
    const closeLightboxBtn = document.getElementById('close-lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxVideo = document.getElementById('lightbox-video');
    
    // معلومات التواصل (محدثة برقمك ورابطك)
    // 🔥🔥 يرجى تغيير هذه البيانات 🔥🔥
    const yourWhatsAppNumber = "212709464781"; 
    const yourMessengerUsername = "abdelhak.montassir.5";
    const messengerLink = `https://m.me/${yourMessengerUsername}`; // الرابط الثابت لفتح المحادثة

    // بيانات المحافظ (مع ميزات المنتج)
    // 🔥🔥 يرجى تغيير الروابط والنصوص والميزات هنا 🔥🔥
    const productData = [
        {
            title: "البزطام الكلاسيكي",
            // ملاحظة: الرابط يجب أن يكون بصيغة /embed/
            video: "https://www.youtube.com/embed/S_T04tFk_YQ", 
            images: ["img/classic-1.jpg", "img/classic-2.jpg", "img/classic-3.jpg"], 
            whatsappMessage: "مرحباً، أرغب في طلب البزطام الكلاسيكي.",
            messengerMessage: "مرحباً، أرجو طلب البزطام الكلاسيكي الذي شاهدته في معرض البزاطم. (المرجع: كلاسيك)", 
            features: [
                "جلد العجل الإيطالي الأصلي", 
                "يتسع لـ 10 بطاقات نقدية", 
                "علبة هدايا فاخرة مجانية",
                "الشحن والتوصيل مجاني"
            ]
        },
        {
            title: "البزطام النحيف (Slim)",
            // رابط فيديو Shorts تم تعديله ليعمل بصيغة /embed/
            video: "https://www.youtube.com/embed//Xhp03d69zB0", 
            images: ["img/slim-1.jpg", "img/slim-2.jpg", "img/slim-3.jpg"],
            whatsappMessage: "مرحباً، أرغب في طلب البزطام النحيف.",
            messengerMessage: "مرحباً، أرجو طلب البزطام النحيف (Slim) الذي شاهدته في معرض البزاطم. (المرجع: نحيف)",
            features: [
                "تصميم نحيف للغاية (7 مم)", 
                "مقاوم للماء والرطوبة", 
                "جيب سري للنقود المعدنية",
                "ضمان 3 سنوات"
            ]
        },
        {
            title: "البزطام الرياضي",
            video: "https://www.youtube.com/embed/5aYkS9jN4iY",
            images: ["img/sport-1.jpg", "img/sport-2.jpg", "img/sport-3.jpg"],
            whatsappMessage: "مرحباً، أرغب في طلب البزطام الرياضي.",
            messengerMessage: "مرحباً، أرجو طلب البزطام الرياضي الذي شاهدته في معرض البزاطم. (المرجع: رياضي)",
            features: [
                "مصنوع من ألياف الكربون المقاومة للخدش", 
                "مشبك نقود قوي من التيتانيوم", 
                "حماية ضد سرقة البيانات (RFID)",
                "مثالي للرياضيين والسفر"
            ]
        }
    ];

    // ===============================================
    // 2. وظائف السلايدر (الانتقال بين المنتجات)
    // ===============================================

    function updateSlider(newIndex, direction) {
        if (newIndex !== currentIndex) {
            const exitingCard = cards[currentIndex];
            exitingCard.classList.remove('active');
            
            if (direction === 'next') {
                exitingCard.classList.add('prev-exit'); 
            } else if (direction === 'prev') {
                exitingCard.classList.add('next-exit'); 
            }
        }
        currentIndex = newIndex;
        cards.forEach(card => card.classList.remove('prev-exit', 'next-exit'));
        dots.forEach(dot => dot.classList.remove('active'));
        cards[currentIndex].classList.add('active');
        dots[currentIndex].classList.add('active');
    }

    nextButton.addEventListener('click', () => {
        const nextIndex = (currentIndex + 1) % totalCards;
        updateSlider(nextIndex, 'next');
    });

    prevButton.addEventListener('click', () => {
        const prevIndex = (currentIndex - 1 + totalCards) % totalCards;
        updateSlider(prevIndex, 'prev');
    });

    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const newIndex = parseInt(e.target.dataset.index);
            if (newIndex === currentIndex) return;
            const direction = newIndex > currentIndex ? 'next' : 'prev'; 
            updateSlider(newIndex, direction);
        });
    });

    // ===============================================
    // 3. وظائف Lightbox (تكبير الصور والفيديو)
    // ===============================================

    function openLightbox(src, type) {
        lightboxImage.classList.remove('active-media');
        lightboxVideo.classList.remove('active-media');

        if (type === 'image') {
            lightboxImage.src = src;
            lightboxImage.classList.add('active-media');
            lightboxVideo.src = ''; 
        } else if (type === 'video') {
            lightboxVideo.src = src;
            lightboxVideo.classList.add('active-media');
            lightboxImage.src = ''; 
        }
        
        lightboxModal.classList.add('show');
    }

    function closeLightbox() {
        lightboxModal.classList.remove('show');
        // إيقاف الفيديو عند الإغلاق
        lightboxVideo.src = ''; 
    }

    // ربط زر الإغلاق
    closeLightboxBtn.addEventListener('click', closeLightbox);

    // ربط النقر خارج المحتوى للإغلاق
    lightboxModal.addEventListener('click', (e) => {
        if (e.target.id === 'lightbox-modal') {
            closeLightbox();
        }
    });

    // الدوال المساعدة لأحداث النقر (لتجنب التكرار)
    const detailsVideoClickHandler = () => {
        const currentVideoSrc = productData[currentIndex].video;
        if (currentVideoSrc) {
            openLightbox(currentVideoSrc, 'video');
        }
    };
    
    const previewImgClickHandler = (imgIndex) => (e) => {
        const currentImageSrc = productData[currentIndex].images[imgIndex];
        openLightbox(currentImageSrc, 'image');
    };

    // ===============================================
    // 4. وظائف واجهة التفاصيل (Details View)
    // ===============================================

    function showDetails(index) {
        const data = productData[index];
        
        // تحديث المحتوى
        detailsTitle.textContent = data.title;
        detailsVideo.src = data.video; 
        
        // تحديث قسم الميزات 
        const ulElement = productFeaturesContainer.querySelector('ul');
        ulElement.innerHTML = ''; 
        data.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            ulElement.appendChild(li);
        });
        
        // 1. ربط النقر على الفيديو الرئيسي لفتحه في Lightbox
        // إزالة أي مستمع قديم قبل إضافة الجديد لتجنب تكرار الأحداث
        detailsVideo.removeEventListener('click', detailsVideoClickHandler); 
        detailsVideo.addEventListener('click', detailsVideoClickHandler);
        
        // 2. ربط النقر على صور المعاينة لفتحها في Lightbox
        previewImgs.forEach((img, i) => { 
            img.src = data.images[i]; 
            // إزالة أي مستمع قديم قبل إضافة الجديد
            img.removeEventListener('click', previewImgClickHandler(i));
            img.addEventListener('click', previewImgClickHandler(i));
        });

        // ربط الواتساب (يعمل بشكل موثوق مع رسالة مخصصة)
        const encodedWhatsappMessage = encodeURIComponent(data.whatsappMessage);
        whatsappBtn.href = `https://wa.me/${yourWhatsAppNumber}?text=${encodedWhatsappMessage}`;

        // حركة الانتقال
        sliderContainer.style.transform = 'translateX(-100%)'; 
        sliderContainer.style.opacity = '0';
        sliderContainer.style.pointerEvents = 'none';
        sliderContainer.style.zIndex = '1'; 

        setTimeout(() => {
            sliderContainer.style.display = 'none'; 
            detailsView.classList.add('active');
            detailsView.style.pointerEvents = 'auto'; 
            detailsView.style.zIndex = '20'; 
        }, 500); 
    }

    function hideDetails() {
        detailsView.classList.remove('active');
        detailsView.style.pointerEvents = 'none'; 
        sliderContainer.style.display = 'flex';
        
        setTimeout(() => {
            sliderContainer.style.transform = 'translateX(0)';
            sliderContainer.style.opacity = '1';
            sliderContainer.style.pointerEvents = 'auto'; 
            sliderContainer.style.zIndex = '15'; 
            detailsView.style.zIndex = '1'; 
        }, 100); 
    }

    detailsButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            currentIndex = index;
            showDetails(currentIndex);
        });
    });
    backButton.addEventListener('click', hideDetails);
    
    // ===============================================
    // 5. وظيفة النسخ والفتح للماسنجر (لضمان تمرير النص)
    // ===============================================

    function copyToClipboardAndOpen(textToCopy, url) {
        // استخدام API الحديث للنسخ
        navigator.clipboard.writeText(textToCopy)
            .then(() => {
                // تنبيه المستخدم بالنسخ قبل الفتح
                alert(`✅ تم نسخ رسالة الطلب: "${textToCopy}". \n\nالرجاء لصقها في محادثة الماسنجر.`);
                
                // فتح الماسنجر بعد النسخ
                window.open(url, '_blank');
            })
            .catch(err => {
                console.error('فشل في نسخ النص:', err);
                alert('فشل النسخ. الرجاء إرسال طلبك يدوياً.');
                window.open(url, '_blank'); // فتح الماسنجر حتى لو فشل النسخ
            });
    }

    // ربط زر الماسنجر الجديد بالوظيفة
    if (messengerBtnJS) {
        messengerBtnJS.addEventListener('click', () => {
            const data = productData[currentIndex];
            // نستخدم الدالة الجديدة لنسخ رسالة المنتج ثم نفتح الرابط الثابت
            copyToClipboardAndOpen(data.messengerMessage, messengerLink);
        });
    }

});

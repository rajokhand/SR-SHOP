(function () {
    'use strict';

    /* ================== ডিফল্ট ডাটা ================== */
    const ORDER_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdCg_46OIfjOkU6tec7b19G4fC9XjQhopZ1GtjGmWDktkh2eg/viewform?usp=publish-editor';
    const U = 'https://images.unsplash.com/';
    const IMG = {
        store:    U + 'photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
        fashion:  U + 'photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
        clothes:  U + 'photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80',
        shoes:    U + 'photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
        jacket:   U + 'photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80',
        tshirt:   U + 'photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=500&q=80',
        shirt:    U + 'photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=80',
        sneaker2: U + 'photo-1552346154-21d32810aba3?auto=format&fit=crop&w=500&q=80',
        hoodie:   U + 'photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80',
        jacket2:  U + 'photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=500&q=80'
    };

    const DEFAULT = {
        site: {
            logo: 'এস আর শপ',
            tagline: 'SR Shop',
            bkash: '01676604205',
            orderUrl: ORDER_URL,
            footerText: 'আপনার বিশ্বস্ত অনলাইন ফ্যাশন শপ।',
            copyright: '© ২০২৬ এস আর শপ (SR Shop)। সর্বস্বত্ব সংরক্ষিত।'
        },
        slides: [
            { image: IMG.store, tag: 'নতুন কালেকশন', tagClass: '', title: 'এস আর শপে স্টাইলের নতুন গল্প', text: 'ট্রেন্ডি জামাকাপড় আর আরামদায়ক জুতা — সব এক জায়গায়।', button: 'অর্ডার করুন', link: ORDER_URL, showPayment: true },
            { image: IMG.fashion, tag: 'ট্রেন্ডিং', tagClass: 'green', title: 'সবার প্রিয় ফ্যাশন, এখন আপনার কাছে', text: 'নতুন ডিজাইন, ভালো ফ্যাব্রিক আর সাশ্রয়ী দাম।', button: 'কালেকশন দেখুন', link: ORDER_URL, showPayment: false },
            { image: IMG.shoes, tag: 'বিশেষ অফার', tagClass: 'green', title: 'স্নিকার্সে ২০% পর্যন্ত ছাড়', text: 'আরাম, স্টাইল আর দামের সেরা মিল — দেরি না করুন।', button: 'অফার কিনুন', link: ORDER_URL, showPayment: false },
            { image: IMG.jacket, tag: 'শীতের কালেকশন', tagClass: '', title: 'ক্যাজুয়াল জ্যাকেটের নতুন স্টাইল', text: 'ঠান্ডায়ও লুক থাকবে অবিকল — জনপ্রিয় ডিজাইন এখনই অর্ডার করুন।', button: 'অর্ডার করুন', link: ORDER_URL, showPayment: false },
            { image: IMG.clothes, tag: 'সব কিছু এক জায়গায়', tagClass: '', title: 'জামাকাপড় থেকে জুতা — সবই এস আর শপে', text: 'বিকাশে পেমেন্ট করুন, বাড়িতেই ডেলিভারি নিন।', button: 'অর্ডার করুন', link: ORDER_URL, showPayment: true }
        ],
        products: [
            { image: IMG.tshirt, name: 'স্টাইলিশ টি-শার্ট', desc: 'কটন ফ্যাব্রিক, অনেক রঙে পাওয়া যাচ্ছে।', price: '১,২৯০ টাকা', badge: 'জনপ্রিয়', badgeClass: '', link: ORDER_URL },
            { image: IMG.shoes, name: 'আরামদায়ক স্নিকার্স', desc: 'হালকা ওজন, দারুণ গ্রিপ, রোজ পরার জন্য বেস্ট।', price: '৩,৪৯০ টাকা', badge: 'অফার', badgeClass: 'green', link: ORDER_URL },
            { image: IMG.jacket, name: 'ক্যাজুয়াল জ্যাকেট', desc: 'স্টাইলিশ কাটিং, শীতের জন্য উপযোগী।', price: '২,৮৫০ টাকা', badge: 'নতুন', badgeClass: '', link: ORDER_URL },
            { image: IMG.shirt, name: 'ক্যাজুয়াল শার্ট', desc: 'অফিসে বা বাইরে — দুই জায়গাতেই মানাবে।', price: '১,৬৯০ টাকা', badge: 'জনপ্রিয়', badgeClass: '', link: ORDER_URL },
            { image: IMG.sneaker2, name: 'স্পোর্টস জুতা', desc: 'দৌড়া বা হাঁটা — আরামের সাথে স্টাইল।', price: '২,৯৯০ টাকা', badge: 'অফার', badgeClass: 'green', link: ORDER_URL },
            { image: IMG.hoodie, name: 'হুডি / সোয়েটশার্ট', desc: 'নরম কাপড়, ঠান্ডার জন্য দারুণ পছন্দ।', price: '২,২৯০ টাকা', badge: 'নতুন', badgeClass: '', link: ORDER_URL }
        ],
        guide: {
            title: 'FreeLLMAPI-OmniRoute Setup Guide',
            note: 'সেটআপের সম্পূর্ণ নির্দেশিকা · ১.৫ MB · PDF ফাইল',
            file: 'FreeLLMAPI-OmniRoute_Setup-Guide.pdf'
        }
    };

    /* ================== স্টোরেজ ================== */
    const DATA_KEY = 'srshop_data_v1';
    const PASS_KEY = 'srshop_admin_pass_v1';
    const DEFAULT_PASS = 'srshop2026';
    let storageOK = true;
    let pendingPass = DEFAULT_PASS;

    function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

    function normalize(o) {
        const d = clone(DEFAULT);
        if (!o || typeof o !== 'object') return d;
        o.site = Object.assign({}, d.site, o.site || {});
        o.guide = Object.assign({}, d.guide, o.guide || {});
        if (!Array.isArray(o.slides) || !o.slides.length) o.slides = d.slides;
        else o.slides = o.slides.map(s => Object.assign({}, d.slides[0], s));
        if (!Array.isArray(o.products) || !o.products.length) o.products = d.products;
        else o.products = o.products.map(p => Object.assign({}, d.products[0], p));
        return o;
    }

    function loadData() {
        try {
            const raw = localStorage.getItem(DATA_KEY);
            if (raw) return normalize(JSON.parse(raw));
        } catch (e) { storageOK = false; }
        return clone(DEFAULT);
    }

    let data = loadData();

    function saveData(showMessage) {
        try {
            localStorage.setItem(DATA_KEY, JSON.stringify(data));
            if (showMessage) toast('সেভ হয়ে গেছে ✅');
            return true;
        } catch (e) {
            storageOK = false;
            toast('সেভ করা যায়নি — ছবি বড় হলে ছোট করুন বা ব্যাকআপ নিন');
            return false;
        }
    }

    function getPass() {
        try { return localStorage.getItem(PASS_KEY) || DEFAULT_PASS; }
        catch (e) { return pendingPass || DEFAULT_PASS; }
    }

    function setPass(p) {
        pendingPass = p;
        try { localStorage.setItem(PASS_KEY, p); } catch (e) { /* ignore */ }
    }
    pendingPass = getPass();

    function esc(v) {
        return String(v == null ? '' : v)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    /* ================== DOM ================== */
    const $ = (s) => document.querySelector(s);
    const slider = $('.hero-slider');
    const slidesHost = $('#slidesHost');
    const dotsWrap = $('#dots');
    const productGrid = $('#productGrid');
    const adminPanel = $('#adminPanel');
    const toastEl = $('#toast');
    let current = 0;
    let timer = null;
    let toastTimer = null;
    let saveTimer = null;

    function toast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
    }

    /* ================== রেন্ডার ================== */
    function renderSite() {
        document.querySelectorAll('.js-logo').forEach(el => { el.textContent = data.site.logo; });
        document.querySelectorAll('.js-tagline').forEach(el => { el.textContent = data.site.tagline; });
        document.querySelectorAll('.js-bkash').forEach(el => { el.textContent = data.site.bkash; });
        document.querySelectorAll('.js-order-link').forEach(el => { el.href = data.site.orderUrl; });
        document.querySelectorAll('.js-tel').forEach(el => { el.href = 'tel:' + String(data.site.bkash).replace(/\D/g, ''); });
        $('.js-footer-text').textContent = data.site.footerText;
        $('.js-copyright').textContent = data.site.copyright;
        $('.js-guide-title').textContent = data.guide.title;
        $('.js-guide-note').textContent = data.guide.note;
        const link = $('.js-guide-link');
        link.href = data.guide.file;
        link.setAttribute('download', data.guide.file.split('/').pop());
    }

    function renderSlides() {
        slidesHost.innerHTML = data.slides.map((s, i) => `
            <div class="slide ${i === 0 ? 'active' : ''}" aria-hidden="${i === 0 ? 'false' : 'true'}">
                <img src="${esc(s.image)}" alt="${esc(s.tag || 'অফার')}">
                <div class="slide-overlay"></div>
                <div class="hero-text">
                    <span class="tag ${s.tagClass === 'green' ? 'tag-green' : ''}">${esc(s.tag)}</span>
                    <h1>${esc(s.title)}</h1>
                    <p>${esc(s.text)}</p>
                    ${s.showPayment ? `<div class="payment-note">পেমেন্ট: বিকাশ (Personal) Send Money → <strong class="js-bkash">${esc(data.site.bkash)}</strong><button class="copy-btn" type="button" aria-label="বিকাশ নম্বার কপি করুন">কপি</button></div>` : ''}
                    <a href="${esc(s.link || data.site.orderUrl)}" target="_blank" rel="noopener noreferrer" class="btn">${esc(s.button)}</a>
                </div>
            </div>`).join('');

        dotsWrap.innerHTML = data.slides.map((_, i) => `
            <button class="dot ${i === 0 ? 'active' : ''}" type="button" role="tab"
                aria-label="${i + 1} নম্বর স্লাইড" aria-selected="${i === 0 ? 'true' : 'false'}"></button>`).join('');

        Array.from(dotsWrap.children).forEach((dot, i) => {
            dot.addEventListener('click', () => { showSlide(i); startTimer(); });
        });
        current = 0;
        startTimer();
    }

    function renderProducts() {
        productGrid.innerHTML = data.products.map((p) => `
            <article class="product-card">
                <div class="img-wrap"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"></div>
                <span class="badge ${p.badgeClass === 'green' ? 'badge-green' : ''}">${esc(p.badge)}</span>
                <h3>${esc(p.name)}</h3>
                <p class="desc">${esc(p.desc)}</p>
                <p class="price">${esc(p.price)}</p>
                <a href="${esc(p.link || data.site.orderUrl)}" target="_blank" rel="noopener noreferrer" class="buy-btn">অর্ডার করুন</a>
            </article>`).join('');
    }

    function renderAll() {
        renderSite();
        renderSlides();
        renderProducts();
        if (!adminPanel.hidden) buildAdminForm();
    }

    /* ================== স্লাইডার ================== */
    function showSlide(index) {
        const slides = slidesHost.querySelectorAll('.slide');
        if (!slides.length) return;
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => {
            const active = i === current;
            slide.classList.toggle('active', active);
            slide.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        Array.from(dotsWrap.children).forEach((dot, i) => {
            dot.classList.toggle('active', i === current);
            dot.setAttribute('aria-selected', i === current ? 'true' : 'false');
        });
    }

    function startTimer() {
        clearInterval(timer);
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        timer = setInterval(() => showSlide(current + 1), 5500);
    }

    $('#prevBtn').addEventListener('click', () => { showSlide(current - 1); startTimer(); });
    $('#nextBtn').addEventListener('click', () => { showSlide(current + 1); startTimer(); });
    slider.addEventListener('mouseenter', () => clearInterval(timer));
    slider.addEventListener('mouseleave', startTimer);
    slider.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { showSlide(current - 1); startTimer(); }
        if (e.key === 'ArrowRight') { showSlide(current + 1); startTimer(); }
    });

    async function copyText(text) {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
                return true;
            }
            const helper = document.createElement('textarea');
            helper.value = text;
            helper.style.position = 'fixed';
            helper.style.opacity = '0';
            document.body.appendChild(helper);
            helper.select();
            const ok = document.execCommand('copy');
            helper.remove();
            return ok;
        } catch (e) { return false; }
    }

    slider.addEventListener('click', async (e) => {
        const btn = e.target.closest('.copy-btn');
        if (!btn) return;
        const ok = await copyText(data.site.bkash);
        btn.textContent = ok ? 'কপি হয়েছে' : 'আরেকবার চাপুন';
        toast(ok ? 'বিকাশ নম্বার কপি হয়েছে: ' + data.site.bkash : 'নম্বারটি লিখে নিন: ' + data.site.bkash);
        setTimeout(() => { btn.textContent = 'কপি'; }, 2000);
    });

    /* ================== অ্যাডমিন ফর্ম ================== */
    function fld(label, inner, full) {
        return `<div class="field ${full ? 'full' : ''}"><label>${esc(label)}</label>${inner}</div>`;
    }
    function txt(group, field, value, index, full) {
        const idx = index === undefined ? '' : ` data-index="${index}"`;
        return fld(field, `<input type="text" data-group="${group}" data-field="${field}"${idx} value="${esc(value)}">`, full);
    }

    function buildAdminForm() {
        $('#siteFields').innerHTML = [
            txt('site', 'logo', data.site.logo),
            txt('site', 'tagline', data.site.tagline),
            txt('site', 'bkash', data.site.bkash),
            txt('site', 'orderUrl', data.site.orderUrl, undefined, true),
            txt('site', 'footerText', data.site.footerText, undefined, true),
            txt('site', 'copyright', data.site.copyright, undefined, true)
        ].join('');

        $('#slidesFields').innerHTML = data.slides.map((s, i) => `
            <div class="edit-item">
                <div class="edit-item-head">
                    <h3>স্লাইড ${i + 1}</h3>
                    <button class="remove-btn" type="button" data-action="remove-slide" data-index="${i}">মুছুন</button>
                </div>
                <img class="thumb" src="${esc(s.image)}" alt="স্লাইড ${i + 1} প্রিভিউ">
                <div class="form-grid">
                    <div class="field full">
                        <label>ছবি (URL বা ফোন থেকে আপলোড)</label>
                        <input type="text" data-group="slides" data-field="image" data-index="${i}" value="${esc(s.image)}">
                        <div class="btn-row">
                            <label class="small-btn file-label">📷 ছবি বাছুন<input type="file" accept="image/*" data-upload="slides" data-index="${i}" hidden></label>
                            <span class="file-note">ফোনের গ্যালারি থেকে ছবি নিলে স্বয়ংক্রিয়ভাবে ছোট হয়ে যায়।</span>
                        </div>
                    </div>
                    ${txt('slides', 'tag', s.tag, i)}
                    ${fld('ট্যাগের রঙ', `<select data-group="slides" data-field="tagClass" data-index="${i}">
                        <option value="" ${s.tagClass !== 'green' ? 'selected' : ''}>লাল</option>
                        <option value="green" ${s.tagClass === 'green' ? 'selected' : ''}>সবুজ</option></select>`)}
                    ${txt('slides', 'title', s.title, i, true)}
                    ${txt('slides', 'text', s.text, i, true)}
                    ${txt('slides', 'button', s.button, i)}
                    ${txt('slides', 'link', s.link, i)}
                    ${fld('অপশন', `<label style="display:flex;gap:8px;align-items:center;font-weight:500">
                        <input type="checkbox" data-group="slides" data-field="showPayment" data-index="${i}" ${s.showPayment ? 'checked' : ''}> বিকাশ নম্বার দেখান</label>`)}
                </div>
            </div>`).join('');

        $('#productsFields').innerHTML = data.products.map((p, i) => `
            <div class="edit-item">
                <div class="edit-item-head">
                    <h3>পণ্য ${i + 1}</h3>
                    <button class="remove-btn" type="button" data-action="remove-product" data-index="${i}">মুছুন</button>
                </div>
                <img class="thumb" src="${esc(p.image)}" alt="পণ্য ${i + 1} প্রিভিউ">
                <div class="form-grid">
                    <div class="field full">
                        <label>ছবি (URL বা ফোন থেকে আপলোড)</label>
                        <input type="text" data-group="products" data-field="image" data-index="${i}" value="${esc(p.image)}">
                        <div class="btn-row">
                            <label class="small-btn file-label">📷 ছবি বাছুন<input type="file" accept="image/*" data-upload="products" data-index="${i}" hidden></label>
                        </div>
                    </div>
                    ${txt('products', 'name', p.name, i)}
                    ${txt('products', 'price', p.price, i)}
                    ${txt('products', 'badge', p.badge, i)}
                    ${fld('ব্যাজের রঙ', `<select data-group="products" data-field="badgeClass" data-index="${i}">
                        <option value="" ${p.badgeClass !== 'green' ? 'selected' : ''}>লাল</option>
                        <option value="green" ${p.badgeClass === 'green' ? 'selected' : ''}>সবুজ</option></select>`)}
                    ${txt('products', 'desc', p.desc, i, true)}
                    ${txt('products', 'link', p.link, i, true)}
                </div>
            </div>`).join('');

        $('#guideFields').innerHTML = [
            txt('guide', 'title', data.guide.title, undefined, true),
            txt('guide', 'note', data.guide.note, undefined, true),
            txt('guide', 'file', data.guide.file, undefined, true),
            fld('নতুন অ্যাডমিন পাসওয়ার্ড', `<input type="text" data-group="admin" data-field="password" value="${esc(pendingPass)}">`, true)
        ].join('');
    }

    function scheduleSave() {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => { saveData(); renderSite(); }, 500);
    }

    adminPanel.addEventListener('input', handleEdit);
    adminPanel.addEventListener('change', handleEdit);

    function handleEdit(e) {
        const el = e.target;
        if (el.type === 'file' && el.dataset.upload) {
            if (e.type === 'change') handleUpload(el);
            return;
        }
        const group = el.dataset.group;
        if (!group) return;
        const value = el.type === 'checkbox' ? el.checked : el.value;
        if (group === 'admin') { pendingPass = value || DEFAULT_PASS; setPass(pendingPass); return; }
        if (group === 'site') data.site[el.dataset.field] = value;
        else if (group === 'guide') data.guide[el.dataset.field] = value;
        else if (group === 'slides') data.slides[+el.dataset.index][el.dataset.field] = value;
        else if (group === 'products') data.products[+el.dataset.index][el.dataset.field] = value;
        scheduleSave();
    }

    function compressImage(file, cb) {
        const reader = new FileReader();
        reader.onload = (ev) => {
            const img = new Image();
            img.onload = () => {
                const max = 1200;
                const scale = Math.min(1, max / img.width);
                const canvas = document.createElement('canvas');
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                cb(canvas.toDataURL('image/jpeg', 0.78));
            };
            img.onerror = () => cb(ev.target.result);
            img.src = ev.target.result;
        };
        reader.onerror = () => toast('ছবি পড়া যায়নি');
        reader.readAsDataURL(file);
    }

    function handleUpload(el) {
        const file = el.files && el.files[0];
        if (!file) return;
        const group = el.dataset.upload;
        const index = +el.dataset.index;
        compressImage(file, (dataUrl) => {
            data[group][index].image = dataUrl;
            saveData();
            renderSlides();
            if (group === 'products') renderProducts();
            buildAdminForm();
            toast('ছবি বসানো হয়েছে ✅');
        });
    }

    adminPanel.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const action = btn.dataset.action;
        const index = +btn.dataset.index;

        if (action === 'add-slide' || action === 'add-product') {
            if (action === 'add-slide') {
                data.slides.push({ ...clone(DEFAULT.slides[0]), image: IMG.clothes, tag: 'নতুন অফার', title: 'নতুন স্লাইডের শিরোনাম', text: 'এখানে বিবরণ লিখুন।' });
            } else {
                data.products.push({ ...clone(DEFAULT.products[0]), image: IMG.hoodie, name: 'নতুন পণ্য', price: '০ টাকা', badge: 'নতুন' });
            }
            saveData(); renderAll(); toast('নতুন আইটেম যোগ হয়েছে');
            return;
        }

        if (action === 'remove-slide' || action === 'remove-product') {
            if (btn.dataset.confirm !== '1') {
                btn.dataset.confirm = '1';
                btn.textContent = 'আবার চাপুন';
                setTimeout(() => { if (btn.isConnected) { btn.dataset.confirm = ''; btn.textContent = 'মুছুন'; } }, 3000);
                return;
            }
            const key = action === 'remove-slide' ? 'slides' : 'products';
            if (data[key].length <= 1) { toast('কমপক্ষে একটি রাখুন'); return; }
            data[key].splice(index, 1);
            saveData(); renderAll(); toast('মুছে ফেলা হয়েছে');
        }
    });

    /* ================== ট্যাব ================== */
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            $('#' + tab.dataset.tab).classList.add('active');
        });
    });

    /* ================== লগইন / প্যানেল ================== */
    const loginModal = $('#loginModal');
    const passwordInput = $('#passwordInput');
    const loginError = $('#loginError');
    const adminBtn = $('#adminBtn');
    const menu = $('#mainMenu');
    const menuToggle = $('#menuToggle');

    function closeMenu() {
        menu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'মেন্যু খুলুন');
    }

    menuToggle.addEventListener('click', () => {
        const open = menu.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        menuToggle.setAttribute('aria-label', open ? 'মেন্যু বন্ধ করুন' : 'মেন্যু খুলুন');
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

    function openLogin() {
        closeMenu();
        loginModal.hidden = false;
        loginError.textContent = '';
        passwordInput.value = '';
        passwordInput.focus();
    }
    function closeLogin() { loginModal.hidden = true; }

    function doLogin() {
        if (passwordInput.value === getPass()) {
            closeLogin();
            adminPanel.hidden = false;
            buildAdminForm();
            adminBtn.textContent = '🔓 অ্যাডমিন';
            adminPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (!storageOK) toast('এই ব্রাউজারে অটো-সেভ নেই — ব্যাকআপ নিন');
        } else {
            loginError.textContent = 'পাসওয়ার্ড মিলেনি। আবার চেষ্টা করুন।';
        }
    }

    adminBtn.addEventListener('click', openLogin);
    $('#loginSubmit').addEventListener('click', doLogin);
    $('#loginCancel').addEventListener('click', closeLogin);
    passwordInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') doLogin(); });
    loginModal.addEventListener('click', (e) => { if (e.target === loginModal) closeLogin(); });

    function closeAdmin() {
        adminPanel.hidden = true;
        adminBtn.textContent = '🔒 অ্যাডমিন';
    }
    $('#closeAdmin').addEventListener('click', closeAdmin);
    $('#previewBtn').addEventListener('click', () => {
        closeAdmin();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    $('#saveBtn').addEventListener('click', () => {
        clearTimeout(saveTimer);
        saveData(true);
        renderSite();
        $('#saveStatus').textContent = 'সেভ হয়েছে: ' + new Date().toLocaleTimeString('bn-BD');
    });

    /* ================== ব্যাকআপ / ইম্পোর্ট / রিসেট ================== */
    const dataModal = $('#dataModal');
    const dataText = $('#dataText');

    $('#exportBtn').addEventListener('click', () => {
        dataText.value = JSON.stringify(data, null, 2);
        dataModal.hidden = false;
    });
    $('#dataCancel').addEventListener('click', () => { dataModal.hidden = true; });
    dataModal.addEventListener('click', (e) => { if (e.target === dataModal) dataModal.hidden = true; });
    $('#copyDataBtn').addEventListener('click', async () => {
        const ok = await copyText(dataText.value);
        toast(ok ? 'কপি হয়েছে ✅' : 'টেক্সট সিলেক্ট করে কপি করুন');
    });

    $('#importInput').addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                data = normalize(JSON.parse(ev.target.result));
                saveData(); renderAll();
                toast('ইম্পোর্ট হয়েছে ✅');
            } catch (err) { toast('ফাইলটি সঠিক JSON নয়'); }
        };
        reader.readAsText(file);
    });

    const resetBtn = $('#resetBtn');
    resetBtn.addEventListener('click', () => {
        if (resetBtn.dataset.confirm !== '1') {
            resetBtn.dataset.confirm = '1';
            resetBtn.textContent = 'আবার চাপুন — সব বদলে যাবে';
            setTimeout(() => { resetBtn.dataset.confirm = ''; resetBtn.textContent = '🔄 ডিফল্টে ফিরিয়ে আনুন'; }, 3500);
            return;
        }
        resetBtn.dataset.confirm = '';
        resetBtn.textContent = '🔄 ডিফল্টে ফিরিয়ে আনুন';
        data = clone(DEFAULT);
        setPass(DEFAULT_PASS);
        saveData(); renderAll();
        toast('ডিফল্ট ডাটা ফিরে এসেছে');
    });

    /* ================== শুরু ================== */
    renderAll();
})();

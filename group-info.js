/**
 * にほんご教室 お知らせ・団体画像 API 連携モジュール
 * - GET /api/public/group-activities/{groupId}/notice
 * - GET /api/group-activities/{groupId}/images
 * - GET /api/public/group-activities/{groupId}/images/{imageId}
 */
(function () {
    'use strict';

    const urlParams = new URLSearchParams(window.location.search);
    const API_BASE = urlParams.get('apiBase') ||
        localStorage.getItem('CALENDAR_API_BASE') ||
        window.CALENDAR_API_BASE ||
        'https://fujimirv.jptungri.shop';

    const GROUP_ID = window.DEFAULT_ACTIVITY_ID || 41;

    const I18N = {
        ja: {
            noticeBtn: 'お知らせ',
            noticeDetail: '詳細を見る',
            noticeDefault: 'にほんご教室（ふじみ野ステラ・イースト）へようこそ！クリックしてお知らせを確認できます。',
            noticeModalTitle: 'にほんご教室からのお知らせ',
            noticeEmpty: '現在、新しいお知らせはありません。',
            noticeError: 'お知らせの読み込みに失敗しました。しばらくしてから再度お試しください。',
            closeBtn: '閉じる',
            galleryBadge: 'フォトギャラリー',
            galleryTitle: '教室の様子・写真',
            gallerySub: '画像をクリックすると原寸サイズで表示されます。',
            openOriginal: '原画像を新しいタブで開く',
            prevImg: '前の写真',
            nextImg: '次の写真',
            eventsBadge: 'イベント情報',
            eventsTitle: '教室のイベント・お知らせ企画',
            eventsSub: 'にほんご教室で開催予定・関連するイベントのご案内です。',
            eventLocation: '場所',
            eventPeople: '対象・人物',
            eventNotes: '備考'
        },
        easy: {
            noticeBtn: 'おしらせ',
            noticeDetail: 'みる',
            noticeDefault: 'にほんご教室へ ようこそ！ここを おすと おしらせを みられます。',
            noticeModalTitle: 'にほんご教室からの おしらせ',
            noticeEmpty: 'いま、あたらしい おしらせは ありません。',
            noticeError: 'おしらせを よみこめませんでした。',
            closeBtn: 'とじる',
            galleryBadge: 'しゃしん',
            galleryTitle: 'きょうしつの しゃしん',
            gallerySub: 'しゃしんを おすと おおきく みられます。',
            openOriginal: 'もとの しゃしんを ひらく',
            prevImg: 'まえの しゃしん',
            nextImg: 'つぎの しゃしん',
            eventsBadge: 'イベント',
            eventsTitle: 'きょうしつの イベント',
            eventsSub: 'にほんご教室の イベントの ごあんない です。',
            eventLocation: 'ばしょ',
            eventPeople: 'ひと・さんかしゃ',
            eventNotes: 'メモ'
        },
        en: {
            noticeBtn: 'Notice',
            noticeDetail: 'Details',
            noticeDefault: 'Welcome to Nihongo Class! Click here to view class announcements.',
            noticeModalTitle: 'Announcements from Nihongo Class',
            noticeEmpty: 'There are currently no new announcements.',
            noticeError: 'Failed to load announcements. Please try again later.',
            closeBtn: 'Close',
            galleryBadge: 'Photo Gallery',
            galleryTitle: 'Class Photos',
            gallerySub: 'Click any photo to view the original full-size image.',
            openOriginal: 'Open original image',
            prevImg: 'Previous',
            nextImg: 'Next',
            eventsBadge: 'Events',
            eventsTitle: 'Class Events',
            eventsSub: 'Upcoming and featured events for Nihongo Class.',
            eventLocation: 'Location',
            eventPeople: 'Participants / People',
            eventNotes: 'Notes'
        },
        zh: {
            noticeBtn: '通知公告',
            noticeDetail: '查看详情',
            noticeDefault: '欢迎来到にほんご教室！点击此处可查看最新通知公告。',
            noticeModalTitle: 'にほんご教室 通知公告',
            noticeEmpty: '目前暂无新通知。',
            noticeError: '通知加载失败，请稍后重试。',
            closeBtn: '关闭',
            galleryBadge: '教室相册',
            galleryTitle: '教室风采・照片',
            gallerySub: '点击图片可查看原图。',
            openOriginal: '在新标签页打开原图',
            prevImg: '上一张',
            nextImg: '下一张',
            eventsBadge: '活动信息',
            eventsTitle: '教室活动・Event',
            eventsSub: 'にほんご教室举办或相关的活动信息。',
            eventLocation: '地点',
            eventPeople: '人物・参与对象',
            eventNotes: '备注'
        },
        vi: {
            noticeBtn: 'Thông báo',
            noticeDetail: 'Chi tiết',
            noticeDefault: 'Chào mừng đến với Lớp học tiếng Nhật! Nhấp vào đây để xem thông báo.',
            noticeModalTitle: 'Thông báo từ Lớp học tiếng Nhật',
            noticeEmpty: 'Hiện tại chưa có thông báo mới.',
            noticeError: 'Không thể tải thông báo. Vui lòng thử lại sau.',
            closeBtn: 'Đóng',
            galleryBadge: 'Thư viện ảnh',
            galleryTitle: 'Hình ảnh lớp học',
            gallerySub: 'Nhấp vào ảnh để xem ảnh gốc kích thước đầy đủ.',
            openOriginal: 'Mở ảnh gốc trong tab mới',
            prevImg: 'Ảnh trước',
            nextImg: 'Ảnh sau',
            eventsBadge: 'Sự kiện',
            eventsTitle: 'Sự kiện lớp học',
            eventsSub: 'Thông tin các sự kiện tại Lớp học tiếng Nhật.',
            eventLocation: 'Địa điểm',
            eventPeople: 'Đối tượng / Người tham gia',
            eventNotes: 'Ghi chú'
        }
    };

    function getLang() {
        const lang = localStorage.getItem('preferredLang') || 'ja';
        return I18N[lang] ? lang : 'ja';
    }

    function t(key) {
        return I18N[getLang()][key] || I18N.ja[key] || key;
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatNoticeHtml(raw) {
        const escaped = escapeHtml(raw.trim());
        return escaped.replace(
            /(https?:\/\/[^\s<]+)/g,
            '<a href="$1" target="_blank" rel="noopener noreferrer" class="text-teal-700 underline hover:text-teal-900 break-all">$1</a>'
        );
    }

    const state = {
        noticeLoaded: false,
        noticeError: false,
        noticeText: '',
        images: [],
        events: [],
        lightboxIndex: -1
    };

    // ─────────────────────────────────────────────
    // モーダル生成（お知らせ・原図ライトボックス）
    // ─────────────────────────────────────────────
    function ensureModals() {
        if (!document.getElementById('notice-modal')) {
            const noticeModal = document.createElement('div');
            noticeModal.id = 'notice-modal';
            noticeModal.className = 'fixed inset-0 z-50 hidden items-center justify-center bg-black/50 backdrop-blur-sm p-4';
            noticeModal.setAttribute('role', 'dialog');
            noticeModal.setAttribute('aria-modal', 'true');
            noticeModal.innerHTML = `
                <div class="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-amber-200 animate-fade-in">
                    <div class="bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-4 flex items-center justify-between text-white">
                        <div class="flex items-center space-x-2.5">
                            <i class="fa-solid fa-bullhorn text-lg"></i>
                            <h3 id="notice-modal-title" class="font-bold text-base md:text-lg"></h3>
                        </div>
                        <button type="button" id="notice-modal-close-x" class="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition" aria-label="Close">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                    <div class="p-6 max-h-[65vh] overflow-y-auto">
                        <div id="notice-modal-body" class="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap"></div>
                    </div>
                    <div class="px-6 py-3 bg-gray-50 border-t border-gray-100 flex justify-end">
                        <button type="button" id="notice-modal-close-btn" class="px-5 py-2 rounded-xl bg-gray-800 hover:bg-gray-900 text-white text-xs font-bold transition"></button>
                    </div>
                </div>
            `;
            document.body.appendChild(noticeModal);

            noticeModal.addEventListener('click', (e) => {
                if (e.target === noticeModal) closeNoticeModal();
            });
            document.getElementById('notice-modal-close-x').addEventListener('click', closeNoticeModal);
            document.getElementById('notice-modal-close-btn').addEventListener('click', closeNoticeModal);
        }

        if (!document.getElementById('image-lightbox-modal')) {
            const lbModal = document.createElement('div');
            lbModal.id = 'image-lightbox-modal';
            lbModal.className = 'fixed inset-0 z-50 hidden items-center justify-center bg-black/90 backdrop-blur-sm p-4';
            lbModal.setAttribute('role', 'dialog');
            lbModal.setAttribute('aria-modal', 'true');
            lbModal.innerHTML = `
                <button type="button" id="lb-close-btn" class="fixed top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition text-lg" aria-label="Close">
                    <i class="fa-solid fa-xmark"></i>
                </button>
                <button type="button" id="lb-prev-btn" class="fixed left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition text-lg hidden">
                    <i class="fa-solid fa-chevron-left"></i>
                </button>
                <button type="button" id="lb-next-btn" class="fixed right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition text-lg hidden">
                    <i class="fa-solid fa-chevron-right"></i>
                </button>
                <div class="max-w-6xl max-h-[90vh] flex flex-col items-center space-y-3" id="lb-content-wrap">
                    <img id="lb-img" src="" alt="" class="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-lg shadow-2xl select-none" />
                    <div class="flex flex-wrap items-center justify-center gap-3 text-xs text-white/80">
                        <span id="lb-caption"></span>
                        <a id="lb-original-link" href="#" target="_blank" rel="noopener noreferrer" class="inline-flex items-center space-x-1 bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-full transition font-medium">
                            <i class="fa-solid fa-up-right-from-square text-[10px]"></i>
                            <span id="lb-original-label"></span>
                        </a>
                    </div>
                </div>
            `;
            document.body.appendChild(lbModal);

            lbModal.addEventListener('click', (e) => {
                if (e.target === lbModal || e.target.id === 'lb-content-wrap') closeLightbox();
            });
            document.getElementById('lb-close-btn').addEventListener('click', closeLightbox);
            document.getElementById('lb-prev-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                stepLightbox(-1);
            });
            document.getElementById('lb-next-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                stepLightbox(1);
            });
        }
    }

    function openNoticeModal() {
        ensureModals();
        const modal = document.getElementById('notice-modal');
        document.getElementById('notice-modal-title').textContent = t('noticeModalTitle');
        document.getElementById('notice-modal-close-btn').textContent = t('closeBtn');

        const bodyEl = document.getElementById('notice-modal-body');
        if (state.noticeError) {
            bodyEl.innerHTML = `<p class="text-rose-600">${escapeHtml(t('noticeError'))}</p>`;
        } else if (state.noticeText && state.noticeText.trim().length > 0) {
            bodyEl.innerHTML = formatNoticeHtml(state.noticeText);
        } else {
            bodyEl.innerHTML = `<p class="text-gray-400 text-center py-4">${escapeHtml(t('noticeEmpty'))}</p>`;
        }

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }

    function closeNoticeModal() {
        const modal = document.getElementById('notice-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
    }

    function resolveApiUrl(pathOrUrl) {
        if (!pathOrUrl) return '';
        return pathOrUrl.startsWith('http') ? pathOrUrl : `${API_BASE}${pathOrUrl}`;
    }

    function getImageUrl(img) {
        if (img.url) {
            return resolveApiUrl(img.url);
        }
        return `${API_BASE}/api/public/group-activities/${GROUP_ID}/images/${img.id}`;
    }

    function showLightboxImage(fullUrl, caption, showNav) {
        ensureModals();
        const lbImg = document.getElementById('lb-img');
        lbImg.src = fullUrl;
        lbImg.alt = caption || '画像';

        document.getElementById('lb-caption').textContent = caption || '';
        const origLink = document.getElementById('lb-original-link');
        origLink.href = fullUrl;
        document.getElementById('lb-original-label').textContent = t('openOriginal');

        const prevBtn = document.getElementById('lb-prev-btn');
        const nextBtn = document.getElementById('lb-next-btn');
        if (showNav && state.images.length > 1) {
            prevBtn.classList.remove('hidden');
            nextBtn.classList.remove('hidden');
            prevBtn.setAttribute('aria-label', t('prevImg'));
            nextBtn.setAttribute('aria-label', t('nextImg'));
        } else {
            prevBtn.classList.add('hidden');
            nextBtn.classList.add('hidden');
        }

        const modal = document.getElementById('image-lightbox-modal');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }

    function openLightbox(index) {
        if (index < 0 || index >= state.images.length) return;
        state.lightboxIndex = index;
        const img = state.images[index];
        showLightboxImage(getImageUrl(img), img.originalName || '', true);
    }

    function openSingleImageLightbox(fullUrl, caption) {
        if (!fullUrl) return;
        state.lightboxIndex = -1;
        showLightboxImage(fullUrl, caption || '', false);
    }

    function stepLightbox(delta) {
        if (state.images.length === 0) return;
        const next = (state.lightboxIndex + delta + state.images.length) % state.images.length;
        openLightbox(next);
    }

    function closeLightbox() {
        const modal = document.getElementById('image-lightbox-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
        state.lightboxIndex = -1;
    }

    // ─────────────────────────────────────────────
    // Header お知らせスクロールバー更新
    // ─────────────────────────────────────────────
    function ensureMarqueeStyle() {
        if (document.getElementById('notice-marquee-style')) return;
        const style = document.createElement('style');
        style.id = 'notice-marquee-style';
        style.textContent = `
            @keyframes notice-marquee {
                0% { transform: translateX(0); }
                100% { transform: translateX(-100%); }
            }
            #header-notice-marquee {
                display: inline-block;
                padding-left: 100%;
                white-space: nowrap;
                animation: notice-marquee 20s linear infinite;
            }
            #header-notice-bar:hover #header-notice-marquee {
                animation-play-state: paused;
            }
        `;
        document.head.appendChild(style);
    }

    function updateHeaderNoticeUI() {
        ensureMarqueeStyle();
        const bar = document.getElementById('header-notice-bar');
        const label = document.getElementById('header-notice-label');
        const detailLabel = document.getElementById('header-notice-detail-label');
        const dot = document.getElementById('header-notice-dot');
        const marquee = document.getElementById('header-notice-marquee');
        if (!bar) return;

        if (label) label.textContent = t('noticeBtn');
        if (detailLabel) detailLabel.textContent = t('noticeDetail');

        const hasNotice = Boolean(state.noticeText && state.noticeText.trim().length > 0);
        if (dot) {
            if (hasNotice) {
                dot.classList.remove('hidden');
            } else {
                dot.classList.add('hidden');
            }
        }
        if (marquee) {
            marquee.textContent = hasNotice
                ? state.noticeText.replace(/\s+/g, ' ').trim()
                : t('noticeDefault');
        }
    }

    // ─────────────────────────────────────────────
    // ギャラリー描画
    // ─────────────────────────────────────────────
    function renderGallery() {
        const section = document.getElementById('group-images-section');
        const gallery = document.getElementById('group-images-gallery');
        if (!section || !gallery) return;

        const badge = document.getElementById('gallery-badge-text');
        const title = document.getElementById('gallery-title-text');
        const sub = document.getElementById('gallery-sub-text');
        if (badge) badge.textContent = t('galleryBadge');
        if (title) title.textContent = t('galleryTitle');
        if (sub) sub.textContent = t('gallerySub');

        if (!state.images || state.images.length === 0) {
            section.classList.add('hidden');
            gallery.innerHTML = '';
            return;
        }

        section.classList.remove('hidden');
        gallery.innerHTML = state.images.map((img, idx) => {
            const fullUrl = escapeHtml(getImageUrl(img));
            const alt = escapeHtml(img.originalName || `Photo ${idx + 1}`);
            return `
                <button type="button" data-img-index="${idx}"
                    class="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gray-100 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500">
                    <img src="${fullUrl}" alt="${alt}" loading="lazy"
                        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                        <span class="opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 text-white text-xs px-3 py-1.5 rounded-full flex items-center space-x-1.5">
                            <i class="fa-solid fa-magnifying-glass-plus"></i>
                        </span>
                    </div>
                </button>
            `;
        }).join('');

        gallery.querySelectorAll('[data-img-index]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-img-index'), 10);
                openLightbox(idx);
            });
        });
    }

    // ─────────────────────────────────────────────
    // イベント一覧描画
    // ─────────────────────────────────────────────
    function formatEventTime(start, end) {
        const s = (start || '').trim();
        const e = (end || '').trim();
        if (s && e) return `${s} 〜 ${e}`;
        return s || e;
    }

    function renderEvents() {
        const section = document.getElementById('group-events-section');
        const list = document.getElementById('group-events-list');
        if (!section || !list) return;

        const badge = document.getElementById('events-badge-text');
        const title = document.getElementById('events-title-text');
        const sub = document.getElementById('events-sub-text');
        if (badge) badge.textContent = t('eventsBadge');
        if (title) title.textContent = t('eventsTitle');
        if (sub) sub.textContent = t('eventsSub');

        if (!state.events || state.events.length === 0) {
            section.classList.add('hidden');
            list.innerHTML = '';
            return;
        }

        section.classList.remove('hidden');
        list.innerHTML = state.events.map((ev, idx) => {
            const imgUrl = ev.imageUrl ? escapeHtml(resolveApiUrl(ev.imageUrl)) : '';
            const evTitle = escapeHtml(ev.title || '');
            const evDate = escapeHtml(ev.eventDate || '');
            const evTime = escapeHtml(formatEventTime(ev.eventTime, ev.endTime));
            const evLoc = escapeHtml(ev.location || '');
            const evPeople = escapeHtml(ev.people || '');
            const evNotes = escapeHtml(ev.notes || '');

            return `
                <article class="bg-white rounded-3xl shadow-md hover:shadow-xl border border-orange-100 overflow-hidden flex flex-col transition-all duration-300">
                    ${imgUrl ? `
                    <button type="button" data-event-img="${idx}"
                        class="group relative aspect-[16/9] w-full overflow-hidden bg-orange-50 focus:outline-none">
                        <img src="${imgUrl}" alt="${evTitle}" loading="lazy"
                            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        <span class="absolute bottom-2.5 right-2.5 bg-black/60 text-white text-[11px] px-2.5 py-1 rounded-full opacity-90 group-hover:opacity-100 transition flex items-center gap-1">
                            <i class="fa-solid fa-magnifying-glass-plus"></i>
                        </span>
                    </button>` : ''}
                    <div class="p-6 flex flex-col flex-1 space-y-3">
                        <div class="flex flex-wrap items-center gap-2 text-xs">
                            ${evDate ? `
                            <span class="inline-flex items-center gap-1.5 bg-orange-50 text-orange-700 border border-orange-200 px-2.5 py-1 rounded-full font-bold">
                                <i class="fa-regular fa-calendar"></i>
                                <span>${evDate}</span>
                            </span>` : ''}
                            ${evTime ? `
                            <span class="inline-flex items-center gap-1.5 bg-teal-50 text-teal-700 border border-teal-200 px-2.5 py-1 rounded-full font-bold">
                                <i class="fa-regular fa-clock"></i>
                                <span>${evTime}</span>
                            </span>` : ''}
                        </div>
                        <h3 class="font-friendly text-lg md:text-xl font-bold text-gray-900 leading-snug">
                            ${evTitle}
                        </h3>
                        <div class="space-y-2 text-xs text-gray-600 pt-1">
                            ${evLoc ? `
                            <div class="flex items-start gap-2">
                                <i class="fa-solid fa-location-dot text-orange-500 mt-0.5 shrink-0"></i>
                                <span><strong class="text-gray-700">${escapeHtml(t('eventLocation'))}:</strong> ${evLoc}</span>
                            </div>` : ''}
                            ${evPeople ? `
                            <div class="flex items-start gap-2">
                                <i class="fa-solid fa-users text-teal-600 mt-0.5 shrink-0"></i>
                                <span><strong class="text-gray-700">${escapeHtml(t('eventPeople'))}:</strong> ${evPeople}</span>
                            </div>` : ''}
                            ${evNotes ? `
                            <div class="flex items-start gap-2 bg-amber-50/70 border border-amber-100 rounded-xl p-3 text-gray-700">
                                <i class="fa-solid fa-note-sticky text-amber-500 mt-0.5 shrink-0"></i>
                                <div class="whitespace-pre-wrap leading-relaxed"><strong class="text-gray-800">${escapeHtml(t('eventNotes'))}:</strong> ${evNotes}</div>
                            </div>` : ''}
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        list.querySelectorAll('[data-event-img]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-event-img'), 10);
                const ev = state.events[idx];
                if (ev && ev.imageUrl) {
                    openSingleImageLightbox(resolveApiUrl(ev.imageUrl), ev.title || '');
                }
            });
        });
    }

    // ─────────────────────────────────────────────
    // API 呼び出し
    // ─────────────────────────────────────────────
    async function loadNotice() {
        try {
            const res = await fetch(`${API_BASE}/api/public/group-activities/${GROUP_ID}/notice`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            state.noticeText = (data && typeof data.notice === 'string') ? data.notice : '';
            state.noticeLoaded = true;
            state.noticeError = false;
        } catch (err) {
            console.warn('Notice API error:', err);
            state.noticeError = true;
        }
        updateHeaderNoticeUI();
    }

    async function loadImages() {
        const section = document.getElementById('group-images-section');
        if (!section) return;
        try {
            const res = await fetch(`${API_BASE}/api/group-activities/${GROUP_ID}/images`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            state.images = Array.isArray(data) ? data : [];
        } catch (err) {
            console.warn('Images API error:', err);
            state.images = [];
        }
        renderGallery();
    }

    async function loadEvents() {
        const section = document.getElementById('group-events-section');
        if (!section) return;
        try {
            const res = await fetch(`${API_BASE}/api/public/group-activities/${GROUP_ID}/events`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            state.events = (data && Array.isArray(data.events)) ? data.events : [];
        } catch (err) {
            console.warn('Events API error:', err);
            state.events = [];
        }
        renderEvents();
    }

    function init() {
        const noticeBar = document.getElementById('header-notice-bar');
        if (noticeBar) {
            noticeBar.addEventListener('click', openNoticeModal);
            noticeBar.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openNoticeModal();
                }
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeNoticeModal();
                closeLightbox();
            } else if (state.lightboxIndex >= 0) {
                if (e.key === 'ArrowLeft') stepLightbox(-1);
                if (e.key === 'ArrowRight') stepLightbox(1);
            }
        });

        window.addEventListener('languageChanged', () => {
            updateHeaderNoticeUI();
            renderEvents();
            renderGallery();
        });

        updateHeaderNoticeUI();
        loadNotice();
        loadEvents();
        loadImages();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.GroupInfo = { openNoticeModal, openLightbox, openSingleImageLightbox, loadNotice, loadEvents, loadImages };
})();

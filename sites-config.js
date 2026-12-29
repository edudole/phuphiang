/* LP360 central site configuration — ภูเพียง
 * FAST V5.1: อำเภอ 1 + ตำบล/ศูนย์ 8 + ห้องสมุด 1 + User 8
 * Excel คอลัมน์ E: User EXEC_URL และ STUDENT_PROFILE_EXEC_URL
 * Excel คอลัมน์ F: MAIN_EXEC_URL (เว้นว่างเมื่อระบุว่าเว้นไว้)
 */
(() => {
  'use strict';
  // ===== Global shared icon =====
  // แก้ URL รูปที่นี่จุดเดียว แล้วใช้ร่วมกันกับเว็บอำเภอ/ตำบล/ห้องสมุด และ /user/*.html
  const GLOBAL_ICON_URL = 'https://static.wixstatic.com/media/a503e5_6ad1ddf406274e8b942cd9ddc1112968~mv2.png';

  // ===== User iframe pages =====
  // เพิ่มไฟล์ใหม่: copy /user/1.html -> /user/2.html แล้วเพิ่ม entry "2" ที่นี่
  // User 1-8: EXEC_URL จาก Excel คอลัมน์ E
  const USER_PAGES = Object.freeze({
    "1": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbyLabJLs-RQs-UD_cTKyaM253uaZa5qAAeRfYx1G8syFsV-3K6gwOwvTBSbS4je6T8SXg/exec",
      SEO_TITLE: "ศกร.ระดับตำบลท่าน้าว",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลท่าน้าว",
    }),
    "2": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbw3P6oqC7nXEbXV7sFU6D9HDEWGezxUAnqJfpFw1ghRpHnOTFAjh_XUm73Kc9k7N20B/exec",
      SEO_TITLE: "ศกร.ระดับตำบลนาปัง",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลนาปัง",
    }),
    "3": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbziK43yecq2_zEcG-3ceig--rEStZyCVeElsjaJIqDhOnK3mtDeAU8db7u9H7CdekGH/exec",
      SEO_TITLE: "ศกร.ระดับตำบลน้ำเกี๋ยน",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลน้ำเกี๋ยน",
    }),
    "4": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbx5RKBBfaE0jipxP8W-pk2Ey31OgGZfvy9OrKRyeNnAGuRRPMkBltoAD4BZRg_4X3CV6g/exec",
      SEO_TITLE: "ศกร.ระดับตำบลม่วงตึ๊ด",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลม่วงตึ๊ด",
    }),
    "5": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbwgsZqoZhLRlZpignpzYI0W4TCbAR8dvP7-z3n0vYilAFRqglwmZQ2h61E20-TcLVwT/exec",
      SEO_TITLE: "ศกร.ระดับตำบลฝายแก้ว",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลฝายแก้ว",
    }),
    "6": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbzhKSlQbgapfkxuCyc8uouU9B4EtgZRKd6uBVSCWG6yKZu-O4Aoi1gX7pRdR8g83fI5/exec",
      SEO_TITLE: "ศกร.ระดับตำบลเมืองจัง",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลเมืองจัง",
    }),
    "7": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbyWmfWXRdB2d2S10fV7B4BXNQjoaIVmHRYfGwSyIEU79i6BzFnwXWdpqJhq7WLohHBaZw/exec",
      SEO_TITLE: "ศกร.ระดับตำบลน้ำแก่น",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลน้ำแก่น",
    }),
    "8": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbwF24FcaOu1rd8l8bhftf6xUKx6tqon7KhZIKpPDBpXjEkZnuvCU-rEYFr-Reue1U3vDQ/exec",
      SEO_TITLE: "ศศช.บ้านดงป่าสัก",
      SEO_DESCRIPTION: "ศศช.บ้านดงป่าสัก",
    }),
  });

  const SITES = Object.freeze({
    "district": Object.freeze({
      SITE_TYPE: "DISTRICT",
      SEO_TITLE: "เว็บไซต์ สกร.ระดับอำเภอภูเพียง",
      SEO_DESCRIPTION: "เว็บไซต์ สกร.ระดับอำเภอภูเพียง",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbz1NieBnTFmO50prpxHVG5J4Q6ghrEv4z0szPx8CrXrift3Aed1I623VnU15tCiTcZc/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzx4hQm6PscwG1hz0scp-9ox63j3M2xfVpfIv82KDki6g1Ot933xGOrBbQUP8CjvUakSg/exec",
      CACHE_PREFIX: "LP360:DISTRICT:PHUPHIANG-DISTRICT:",
    }),
    "thanao": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลท่าน้าว",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลท่าน้าว",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyLabJLs-RQs-UD_cTKyaM253uaZa5qAAeRfYx1G8syFsV-3K6gwOwvTBSbS4je6T8SXg/exec",
      CACHE_PREFIX: "LP360:TAMBOL:PHUPHIANG-THANAO:",
    }),
    "napang": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลนาปัง",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลนาปัง",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbw3P6oqC7nXEbXV7sFU6D9HDEWGezxUAnqJfpFw1ghRpHnOTFAjh_XUm73Kc9k7N20B/exec",
      CACHE_PREFIX: "LP360:TAMBOL:PHUPHIANG-NAPANG:",
    }),
    "namkian": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลน้ำเกี๋ยน",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลน้ำเกี๋ยน",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbziK43yecq2_zEcG-3ceig--rEStZyCVeElsjaJIqDhOnK3mtDeAU8db7u9H7CdekGH/exec",
      CACHE_PREFIX: "LP360:TAMBOL:PHUPHIANG-NAMKIAN:",
    }),
    "muangtuet": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลม่วงตึ๊ด",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลม่วงตึ๊ด",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbx5RKBBfaE0jipxP8W-pk2Ey31OgGZfvy9OrKRyeNnAGuRRPMkBltoAD4BZRg_4X3CV6g/exec",
      CACHE_PREFIX: "LP360:TAMBOL:PHUPHIANG-MUANGTUET:",
    }),
    "faikaeo": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลฝายแก้ว",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลฝายแก้ว",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwgsZqoZhLRlZpignpzYI0W4TCbAR8dvP7-z3n0vYilAFRqglwmZQ2h61E20-TcLVwT/exec",
      CACHE_PREFIX: "LP360:TAMBOL:PHUPHIANG-FAIKAEO:",
    }),
    "mueangchang": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลเมืองจัง",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลเมืองจัง",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzhKSlQbgapfkxuCyc8uouU9B4EtgZRKd6uBVSCWG6yKZu-O4Aoi1gX7pRdR8g83fI5/exec",
      CACHE_PREFIX: "LP360:TAMBOL:PHUPHIANG-MUEANGCHANG:",
    }),
    "namkaen": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลน้ำแก่น",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลน้ำแก่น",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyWmfWXRdB2d2S10fV7B4BXNQjoaIVmHRYfGwSyIEU79i6BzFnwXWdpqJhq7WLohHBaZw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:PHUPHIANG-NAMKAEN:",
    }),
    "dongphasak": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศศช.บ้านดงป่าสัก",
      SEO_DESCRIPTION: "ศศช.บ้านดงป่าสัก",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwF24FcaOu1rd8l8bhftf6xUKx6tqon7KhZIKpPDBpXjEkZnuvCU-rEYFr-Reue1U3vDQ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:PHUPHIANG-DONGPHASAK:",
    }),
    "library": Object.freeze({
      SITE_TYPE: "LIBRARY",
      SEO_TITLE: "ห้องสมุดประชาชนอำเภอภูเพียง",
      SEO_DESCRIPTION: "ห้องสมุดประชาชนอำเภอภูเพียง",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzo1_yWS6CZnWCtLcwkDyuKDXhtrOhvXelCrXdPWQScAM09wQSiQPnaa_0n7yBRPF2Eow/exec",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:LIBRARY:PHUPHIANG-LIBRARY:",
    }),
  });

  // URL เพิ่มเติมของหน้า iframe เดิม (เฉพาะกรณีใช้งาน)
  // info.html ใช้ BACKOFFICE_EXEC_URL และ mode=dbadmin โดยอัตโนมัติ
  const AUX_EXEC_URLS = Object.freeze({
    LOGIN009_EXEC_URL: '',
    LOGIN512_EXEC_URL: '',
    BACKOFFICE_EXEC_URL: '',
    SUPERADMIN_EXEC_URL: '',
    PROFILE_EXEC_URL: '',
    PAGE_458753_EXEC_URL: '',
    LIBRARY_QUIZ_EXEC_URL: '',
    LIBRARY_CLASSROOM_EXEC_URL: '',
  });

  function detectSiteKey() {
    const script = document.currentScript;
    let basePath = '/';
    try {
      if (script && script.src) basePath = new URL('.', script.src).pathname;
    } catch (_) {}
    let path = location.pathname || '/';
    if (path.startsWith(basePath)) path = path.slice(basePath.length);
    path = path.replace(/^\/+/, '');
    const first = (path.split('/')[0] || '').toLowerCase();
    if (first && Object.prototype.hasOwnProperty.call(SITES, first)) return first;
    return 'district';
  }

  const SITE_KEY = detectSiteKey();
  const site = SITES[SITE_KEY] || SITES.district;
  // Isolate data/theme/login caches from previous deployments.
  function endpointFingerprint(value) {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i++) { hash ^= value.charCodeAt(i); hash = Math.imul(hash, 16777619); }
    return (hash >>> 0).toString(36);
  }
  const runtimePrefix = site.CACHE_PREFIX + 'V51:' + endpointFingerprint(String(site.MAIN_EXEC_URL || '') + '|' + String(site.STUDENT_PROFILE_EXEC_URL || '')) + ':';
  const cfg = Object.freeze({
    SITE_KEY,
    SITE_TYPE: site.SITE_TYPE,
    SEO_TITLE: site.SEO_TITLE || '',
    SEO_DESCRIPTION: site.SEO_DESCRIPTION || '',
    EXEC_URL: site.MAIN_EXEC_URL,
    API_URL: site.MAIN_EXEC_URL,
    MAIN_EXEC_URL: site.MAIN_EXEC_URL,
    STUDENT_PROFILE_EXEC_URL: site.STUDENT_PROFILE_EXEC_URL || '',
    CACHE_PREFIX: runtimePrefix,
    BASE_CACHE_PREFIX: site.CACHE_PREFIX,
    GLOBAL_ICON_URL: GLOBAL_ICON_URL
  });

  function applyGlobalIcon_() {
    if (!GLOBAL_ICON_URL || !document || !document.head) return;
    const defs = [
      ['icon', 'image/png'],
      ['shortcut icon', 'image/png'],
      ['apple-touch-icon', ''],
      ['apple-touch-icon-precomposed', '']
    ];
    defs.forEach(([rel, type]) => {
      let el = document.head.querySelector('link[data-lp360-global-icon="' + rel + '"]');
      if (!el) {
        el = document.createElement('link');
        el.rel = rel;
        el.setAttribute('data-lp360-global-icon', rel);
        document.head.appendChild(el);
      }
      if (type) el.type = type;
      el.href = GLOBAL_ICON_URL;
    });
  }

  window.LP360_AUX_EXEC_URLS = AUX_EXEC_URLS;
  window.LP360_SITES_CONFIG = SITES;
  window.LP360_USER_PAGES_CONFIG = USER_PAGES;
  window.LP360_GLOBAL_ICON_URL = GLOBAL_ICON_URL;
  window.LP360_CURRENT_SITE_KEY = SITE_KEY;
  window.APP_CONFIG = cfg;
  if (cfg.STUDENT_PROFILE_EXEC_URL) {
    window.STUDENT_PROFILE_WEB_APP_URL = cfg.STUDENT_PROFILE_EXEC_URL;
  }
  applyGlobalIcon_();
})();

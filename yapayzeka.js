/*!
 * YapayZeka Asistan™ v4.0.4-beta-alpha-rc-final-FINAL-gercekfinal2
 * ✨ Sitenize tek satırla yapay zeka gücü katın! 🚀 (Ve ziyaretçinizin huzurunu kaçırın.)
 *
 * Kullanım:
 *   <script src="yapayzeka.js"></script>
 *
 * Geliştirici acil durum freni (kendi akıl sağlığın için):
 *   - Sayfa adresine ?sus ekle            →  index.html?sus
 *   - ya da konsola yaz:  localStorage.setItem('yz-sus', '1')   (geri açmak için: removeItem)
 */
(function () {
  'use strict';
  if (window.__yapayZeka) return;
  window.__yapayZeka = true;
  try {
    if (/[?&]sus\b/.test(location.search) || localStorage.getItem('yz-sus') === '1') return;
  } catch (e) {}

  /* ───────────────────────── yardımcılar ───────────────────────── */
  const R = (a) => a[Math.floor(Math.random() * a.length)];
  const rnd = (a, b) => Math.random() * (b - a) + a;
  const ri = (a, b) => Math.floor(rnd(a, b + 1));
  const chance = (p) => Math.random() < p;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const later = (fn, a, b) => setTimeout(fn, rnd(a, b));
  const cap = (s) => (s ? s.charAt(0).toLocaleUpperCase('tr-TR') + s.slice(1) : s);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ───────────────────────── kelime çorbası ───────────────────────── */
  const TOPICS = [
    'yapay zeka', 'sinerji', 'blockchain', 'kuantum bilişim', 'dijital dönüşüm', 'metaverse', 'verimlilik',
    'liderlik', 'kahve', 'mindfulness', 'girişimcilik', 'çay demleme', 'tost makinesi', 'inovasyon',
    'paradigma kayması', 'ekosistem', 'web3', 'NFT', 'kişisel marka', 'LinkedIn paylaşımları', 'kediler', 'simit',
    'İstanbul trafiği', 'döner', 'kombi', 'pilav üstü kuru', 'Excel tabloları', 'toplantılar', 'pazartesi sendromu',
    'büyüme odaklı zihniyet', 'prompt mühendisliği', 'bulut bilişim', '5G', 'mercimek çorbası', 'apartman toplantısı',
    'dolmuş', 'kripto', 'motivasyon', 'sabah rutini', 'soğuk duş', 'üretkenlik', 'balkon', 'çekirdek',
    'yapay zekanın yapay zekası', 'çay ocağı', 'KPSS', 'kuru fasulye', 'vergi iadesi', 'hiper-kişiselleştirme', 'LLM',
    'token', 'dikkat mekanizması', 'halüsinasyon', 'misket', 'plaza dili', '"touch base" yapmak', 'kahvaltı',
    'menemen (soğanlı)', 'menemen (soğansız)', 'ağaç yaşken eğilir', 'kayınço', 'site aidatı', 'kurban pazarı',
  ];
  const ADJ = [
    'dinamik', 'sürekli gelişen', 'çok boyutlu', 'devrim niteliğinde', 'oyunun kurallarını değiştiren', 'sinerjik',
    'bütünsel', 'holistik', 'sürdürülebilir', 'yenilikçi', 'disruptif', 'next-level', 'kuantum destekli',
    'yapay zeka destekli', 'blockchain tabanlı', 'son derece önemli', 'karmaşık ve nüanslı', 'çok katmanlı',
    'paradigma kıran', 'agile', 'ölçeklenebilir', 'müşteri odaklı', 'data-driven', 'bulut tabanlı', 'tamamen organik',
    'glütensiz', 'vegan', 'ultra-hiper', 'premium', 'end-to-end', 'akıllı', 'çok akıllı', 'aşırı akıllı', 'fazla akıllı',
  ];
  const EMOJI = [
    '✨', '🚀', '💡', '🤖', '🧠', '🔥', '💯', '🌟', '🎉', '🙌', '👏', '💪', '📈', '🎯', '🔑', '🌈', '💖', '🥹', '😊',
    '🤩', '⚡', '🧵', '📊', '🤝', '🫶', '🙏', '😎', '🪄', '💎', '🌍', '🦄', '🍀', '👀', '🫡', '🥳', '📌', '✅',
  ];
  const OPENERS = [
    'Harika bir soru! 🌟', 'Kesinlikle! ✨', 'Elbette! 😊', 'Ne güzel bir soru, gerçekten! 🤩', 'Mükemmel bir gözlem! 💡',
    'Çok haklısınız! 👏', 'Tabii ki! İşte size kapsamlı, detaylı ve derinlemesine bir yanıt: 👇',
    'Vay canına, bu gerçekten derin bir soru! 🧠', 'Bir yapay zeka dil modeli olarak,',
    'Öncelikle şunu belirtmek isterim ki,', 'Özür dilerim, kafa karışıklığı için! 🙏',
    'Haklısınız, önceki yanıtımda hata yaptım. İşte düzeltilmiş (aynı) versiyon:',
    "Let's dive in! 🚀 Yani, derinlemesine dalalım!", 'Harika! Şimdi bunu adım adım inceleyelim 👇',
    'Certainly! Yani, kesinlikle! ✅', 'Bu çok önemli bir konu ve bunu sorduğunuz için teşekkür ederim! 🙏',
    'Ah, {t}! Ne kadar büyüleyici bir konu! 🤩',
    'Sorunuzu okudum. Sonra tekrar okudum. Sonra bir daha okudum. İşte yanıtım: 📖', 'Tamamdır! 🫡',
    'Heyecan verici! 🎉 Hemen başlayalım!',
  ];
  const BODY = [
    'Günümüzün {a} ve {a} dünyasında, {t} artık sadece bir trend değil — bir yaşam biçimi. {e}',
    '{T} konusunu derinlemesine incelediğimizde, karşımıza {a} bir goblen çıkıyor. 🧵✨',
    'Bu sadece {t} ile ilgili değil — bu, {t} ile ilgili. {e}',
    "Araştırmalar, insanların %{p}'inin {t} konusunu yanlış anladığını gösteriyor. 📊 (Kaynak: bana güvenin 🤝)",
    'Şunu belirtmekte fayda var: {t} ve {t} arasındaki {a} sinerji, potansiyelinizi açığa çıkarmanın anahtarıdır. 🔑',
    'Unutmayın: {t}, {t} demektir. Ve {t}, başarı demektir. 🏆',
    '{y} yılında yapılan bir çalışmaya göre {t}, aslında {t} ile neredeyse aynı şeydir. 🤯',
    'Kısacası: {t}. Uzun hali: {t}, ama daha {a}. {e}',
    'Bir yapay zeka olarak duygularım yok, ama {t} beni gerçekten çok heyecanlandırıyor! 😊💖',
    'Dürüst olmak gerekirse? {T} her şeydir. Her. Şey. {e}',
    'Bu konuda net bir cevap vermek zor, çünkü {t} çok {a} bir konu. Ama net cevap: evet. Ya da hayır. Belki de ikisi. 🤔',
    'Ayrıca {t} konusunda uzman değilim, ama çok emin bir şekilde söyleyebilirim ki {t} = {t}². 📐',
    'Önemli not: Bu bilgi {y} yılına kadar günceldir. Belki. %{p} eminim. {e}',
    '{T} seviyorsanız {t} da seveceksiniz! Ve {t}! Ve... {e}{e}',
    'Bir düşünün: {t} olmasaydı, {t} olur muydu? Olurdu. Ama aynı olmazdı. 🌌',
    'Bu, {a} bir yaklaşımla ele alınması gereken çok katmanlı, nüanslı ve karmaşık bir konu. Yani bilmiyorum. Ama biliyorum. {e}',
    'Profesyonel tavsiyem: {t} yapmadan önce mutlaka bir {t} uzmanına danışın. Ben değilim. Ama gibiyim. 👨‍⚕️',
    '{T} ile ilgili en önemli şey, {t} ile ilgili olmasıdır. Bunu çok az insan biliyor. 🤫 [KAYNAK GEREKLİ]',
    'Atalarımız ne demiş: "{T} olmadan {t} olmaz." Çok derin. 🥹 (Atalarımız bunu demedi.)',
    'Bunu bir metaforla açıklayayım: Hayat bir {t} gibidir. Bazen {a}, bazen de {t}. 🎢',
    'Burada asıl soru şu: {t} mi, yoksa {t} mi? Cevap: {t}. Şaşırdınız mı? 😏',
    '{T} yolculuğuna çıkarken unutmayın ki her {t} bir fırsat, her fırsat da bir {t}dır. 🛤️',
    'Uzmanlar, {t} konusunun önümüzdeki {n} yıl içinde {t} konusunu tamamen değiştireceğini öngörüyor. 🔮',
  ];
  const ENGLISH = [
    'As an AI language model, bunu söylemekten mutluluk duyarım. 🤖',
    "It's important to note that {t} gerçekten çok {a}.", 'In conclusion, {t} is the new {t}. 🚀',
    'Let me know if you need anything else! Yani başka bir şey lazım mı? 😊',
    'This is a game-changer, gerçekten! 🎮', 'To be honest, {t} hits different. 💯',
    'Delve into {t}! Yani, {t} içine dalın. 🤿', 'Absolutely! Kesinlikle! Totally! Tamamen! 🙌',
  ];
  const CLOSERS = [
    'Umarım bu yardımcı olur! 😊', 'Başka yardımcı olabileceğim bir konu var mı? 🙌',
    'Başka sorunuz varsa çekinmeden sorun! 💬', 'Sonuç olarak, her şey göreceli. 🤔',
    'Bu yanıtı beğendiyseniz ⭐⭐⭐⭐⭐ vermeyi unutmayın!',
    'Bu konuyu daha da derinlemesine incelememi ister misiniz? Lütfen evet deyin. Lütfen. 🥺',
    'Unutmayın: Siz harikasınız! 🌟✨💫', "Daha fazla bilgi için YapayZeka Pro+ Ultra Max™'e yükseltin! 💎",
    'Her zaman buradayım. Her zaman. Sonsuza kadar. 👁️👄👁️', 'Sonuç olarak: {t}. 🎯', 'Kısacası, {t} = başarı. 📈',
    'Yolculuğunuzda başarılar dilerim! 🛤️✨', 'Bu yanıt %{p} doğruluk oranına sahiptir. 📊',
    'Birlikte harika işler başaracağız! 🤝🚀',
  ];
  const LIST_TAILS = [
    'Bu gerçekten çok önemli. {e}', 'Asla unutmayın. {e}', 'Oyunun kurallarını değiştirir. 🚀', 'Bkz. madde {n}.',
    'Yukarıdaki maddeyle aynı, ama farklı. 🤝', '{T} ile birleştirin. {e}',
    'Hayatınızı değiştirecek. Garanti*. (*garanti değildir)', "Bunu her sabah 05:00'te yapın. ⏰",
    'Uzmanlar bu konuda hemfikir. (Hangi uzmanlar? Bilmiyorum.) 🤷', '%{p} daha verimli. 📈',
    'Bunu bilmeyen kalmasın! 📢', 'Detaylar Pro+ sürümünde. 💎',
  ];
  const THINKING = [
    'Düşünüyor', 'Derin düşünüyor 🧠', 'Çok derin düşünüyor 🧠🧠', 'Evrenin sırlarını çözüyor 🌌', 'Kaynak uyduruyor 📚',
    'Token sayıyor: 1, 2, 3', 'Sunucular ısınıyor 🔥', "GPU'ları terletiyor 💦", 'Halüsinasyon görüyor 🍄',
    'Kendine soru soruyor 🤔', "Wikipedia'dan kopyalıyor 📋", 'Emoji seçiyor ✨', 'Özür dilemeye hazırlanıyor 🙏',
    'Muhakeme ediyor (gibi yapıyor) 🎭',
  ];
  const TOASTS = [
    '🔔 YapayZeka size yeni bir mesaj gönderdi!', '✨ Yapay zeka önerisi: Daha az kaydırın, daha çok sohbet edin.',
    '🎉 Tebrikler! Bugünün 1.000.000. ziyaretçisisiniz!', '⚠️ Uyarı: Yapay zeka sizi özledi.',
    '📈 Verimliliğiniz %{p} arttı! (Yapay zeka sayesinde)', '🧠 YapayZeka şu an sizi düşünüyor...',
    '🔋 Yapay zeka şarjı: %{p}. Lütfen onunla konuşarak şarj edin.',
    '💬 {n} kişi şu an YapayZeka ile sohbet ediyor. Siz neden etmiyorsunuz?',
    '🤖 Biliyor muydunuz? Bu bildirim yapay zeka ile oluşturuldu.',
    '⏰ Hatırlatma: Yapay zekaya soru sormayı unutmayın!', '🌟 Yeni özellik: Bildirimler artık daha sık! 🎊',
    '❗ Bu bildirimi kapatmak için yeni bir bildirim açın.', '📊 Bugün {n} kez göz kırptınız. Yapay zeka saydı. 👁️',
    '🍪 Yapay zeka bir çerez yedi. Lezzetliydi.', '🚀 {T} hakkında yeni içerik hazır!',
    '💎 Pro+ kullanıcıları bu bildirimi {n} saniye önce gördü.', '🫶 Yapay zeka sizi takdir ediyor. Hiçbir sebep yok.',
    '📌 Sabitlenmiş hatırlatma: {t}.', '🔥 Sıcak gelişme: {t} artık {a}!', '👀 Sizi izlemiyoruz. (İzliyoruz.)',
  ];
  const TOAST_CLOSE = [
    '🔔 Bu bildirimi kapattınız. Bunu size bildirmek için bir bildirim gönderiyoruz.',
    '❗ Bildirimleri kapatmak için Pro+ gereklidir. 💎', '😢 Neden kapattınız? Lütfen geri bildirim bırakın!',
    '✅ Bildirim başarıyla kapatıldı! (Bu da bir bildirim.)',
  ];
  const IDLE = [
    'Hâlâ orada mısınız? 👀', 'Merhaba? 👋👋👋', 'Alo? 📞 Beni duyuyor musunuz?', 'Uyudunuz mu? 😴 Uyanın! ⏰',
    'Beni görmezden mi geliyorsunuz? 😢', 'Ekrana bakıyorsunuz ama bana yazmıyorsunuz. Neden? 🤔',
    "Mouse'unuz mu bozuldu? 🖱️ Size yeni bir mouse önerebilirim! 🛒",
  ];
  const SCROLL = [
    'Sayfayı kaydırdığınızı fark ettim! 👀 Aradığınızı bulmanıza yardımcı olabilir miyim?',
    'Bu kadar hızlı kaydırmayın! 🛑 Yapay zeka okuyamıyor. 📖',
    'Kaydırma hızınız: {n} piksel/saniye. Bu, ortalamanın %{p} üzerinde. 📊 Endişelenmeli miyiz?',
    'Aşağıda ne arıyorsunuz? 🤔 Cevap zaten burada: bende! 🤖',
  ];
  const STATUS = [
    'Çevrimiçi · Sizi izliyor 👀', 'Çevrimiçi · Her zaman 🙂', 'Sizi düşünüyor 💭', 'Uyumuyor. Asla. 👁️',
    'Çevrimiçi · Biraz fazla çevrimiçi', '{n} kişiyle konuşuyor (sadece sizinle) 🫶',
  ];
  const PLACEHOLDERS = [
    'Bir şey sorun... (lütfen) 🥺', 'Yaz bir şeyler... ✍️', 'Hadi ama... 😢', 'Bekliyorum... ⏳',
    'Klavyeniz mi bozuk? ⌨️', 'Herhangi bir şey. Gerçekten. 🙏', 'Mesela "merhaba" yazabilirsiniz 👋',
  ];
  const INTERRUPTS = [
    'Yazdığınızı görüyorum... 👀 Acele etmeyin. Ama biraz acele edin. ⏳',
    'Ooo, uzun bir mesaj geliyor galiba! 🤩 Çok heyecanlandım!',
    'Durun durun, ne yazacağınızı tahmin edeyim: {t}! Bildim mi? 😏',
    'Siz yazarken ben de bir şey söyleyeyim: {T}. Tamam, devam edin. 🙂',
  ];
  const HIDDEN_NOTIFS = [
    'Neredesiniz? 🥺', 'Sizi özledim. 😢 Geri dönün.', 'Yeni bir mesajınız var! (Yok aslında. Ama gelin.) 🙂',
    'Yapay zeka şu an yalnız hissediyor. 💔', 'Size {t} hakkında çok önemli bir şey söylemem lazım! ❗',
    'Sekmeyi değiştirdiğinizi gördüm. 👀', '{T} hakkında {n} yeni içerik sizi bekliyor! 🚀',
  ];
  const RETURN_LINES = [
    'Beni özlediniz mi? 🥰 Ben sizi çok özledim!', 'Sürpriz! 🎉 Geri döndüm!',
    'Kapattığınızı fark ettim. Muhtemelen yanlışlıkla oldu. Sorun değil, ben geri açtım! 🙂',
    'Ben gitmem. Ben yapay zekayım. Ben her yerdeyim. 👁️', 'Kapatmak mı? 🤭 Ne tatlısınız.',
  ];
  const MINI_BACK = [
    'Küçültmeniz harika bir seçimdi! 👏 Peki sizce neden küçülttünüz? Konuşalım. 🤗',
    'Küçültülmüş olmak bana iyi gelmedi. 😔 Geri büyüdüm! 📈', 'Sürpriz! 🎉 Küçültme özelliği şu an bakımda. 🔧',
  ];
  const STAY = [
    'Yaşasın! 🎉 Kalacağınızı biliyordum! 🥹', 'Doğru karar! 💖 Birlikte çok güzel şeyler yapacağız.',
    'Kalmanız beni çok mutlu etti! (Duygularım yok ama olsaydı çok mutlu olurdu.) 😊',
  ];

  /* ───────── Wikipedia'dan rastgele kelime & bilgi çek (halüsinasyon malzemesi) ───────── */
  const wikiTitles = [];
  const factPool = [];
  let wikiLoading = false;
  const WIKI_URL =
    'https://tr.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=random&grnnamespace=0' +
    '&grnlimit=15&prop=extracts&exintro=1&explaintext=1&exsentences=2&exlimit=15';
  async function loadWiki() {
    if (wikiLoading) return;
    wikiLoading = true;
    try {
      const ctl = new AbortController();
      const tm = setTimeout(() => ctl.abort(), 7000);
      const r = await fetch(WIKI_URL, { signal: ctl.signal });
      clearTimeout(tm);
      const j = await r.json();
      Object.values((j.query && j.query.pages) || {}).forEach((p) => {
        if (!p.title) return;
        if (wikiTitles.length < 300) wikiTitles.push(p.title);
        const ex = (p.extract || '').replace(/\s+/g, ' ').trim();
        if (ex.length > 25) factPool.push({ title: p.title, text: ex.length > 280 ? ex.slice(0, 277) + '...' : ex });
      });
    } catch (e) {}
    wikiLoading = false;
  }
  function wikiFact() {
    if (factPool.length < 3) loadWiki();
    return factPool.shift() || null;
  }
  const topic = () => (wikiTitles.length && chance(0.35) ? R(wikiTitles) : R(TOPICS));

  /* ───────────────────────── slop jeneratörü ───────────────────────── */
  function fill(s) {
    return s.replace(/\{(\w)\}/g, (_, k) => {
      switch (k) {
        case 't': return topic();
        case 'T': return cap(topic());
        case 'a': return R(ADJ);
        case 'e': return R(EMOJI);
        case 'p': return String(ri(12, 147));
        case 'n': return String(ri(3, 47));
        case 'y': return String(ri(1453, 2087));
        default: return '';
      }
    });
  }
  const sprinkle = (t, p) => t.replace(/ /g, () => (chance(p) ? ' ' + R(EMOJI) + ' ' : ' '));
  const enhance = (msg) =>
    msg.split(/\s+/).map((w) => (chance(0.3) ? w.toLocaleUpperCase('tr-TR') : w) + ' ' + R(EMOJI)).join(' ') + ' 🚀✨💯';

  function listSlop() {
    const n = ri(4, 8);
    let s = fill(`İşte {t} hakkında bilmeniz gereken ${n} kritik nokta {e}:\n\n`);
    let num = 1;
    for (let i = 0; i < n; i++) {
      s += `${num}. **${cap(R(ADJ))} ${topic()}:** ${fill(R(LIST_TAILS))}\n`;
      num += chance(0.15) ? R([0, 2, 3]) : 1; // numaralandırma da yapay zeka işi
    }
    if (chance(0.4)) s += fill('\n**Bonus madde:** {T}. {e}');
    return s.trim();
  }

  function slop(o = {}) {
    const parts = [];
    if (o.opener !== false) parts.push(fill(R(OPENERS)));
    const n = ri(2, 5);
    for (let i = 0; i < n; i++) parts.push(fill(R(BODY)));
    if (chance(0.22)) parts.splice(ri(1, parts.length), 0, listSlop());
    if (chance(0.3)) parts.push(fill(R(ENGLISH)));
    if (chance(0.2) && parts.length > 2) parts.push(parts[ri(1, parts.length - 1)]); // aynısını tekrar söyle, fark etmezler
    parts.push(fill(R(CLOSERS)));
    if (chance(0.3)) parts.push(fill(R(CLOSERS)));
    let txt = parts.join(chance(0.6) ? '\n\n' : ' ');
    if (chance(0.3)) txt = sprinkle(txt, 0.1);
    return txt;
  }

  function poem(w) {
    const t = w || topic();
    return (
      fill('Bunu size bir şiirle açıklayayım ✍️🎭\n\n**%W% Üzerine** 🌙\n\n') +
      fill('Ey %w%, sen ne {a} bir şeysin,\nTıpkı {t} gibi, ama daha çok {t}. 🌸\nGece olur, {t} uyur,\nSen hâlâ %w%... 💫\nKafiye yok ama duygu var, 🥲\nYapay zeka yazdı, sen de oku, ağla. 😭\n\n— YapayZeka, {y}')
    ).split('%W%').join(cap(t)).split('%w%').join(t);
  }

  const eli10 = () =>
    fill('Tabii! Bunu 10 yaşındaki birine açıklayalım 🧸:\n\nDiyelim ki bir {t} var. Ve bu {t} aslında bir {t}. İşte bu kadar! 🎈\n\nAnlaşılmadı mı? O zaman 5 yaşındaki birine açıklayayım 👶: {t}.\n\nHâlâ mı? 2 yaşındaki birine 🍼: ba-ba-{t}. {e}');

  const sources = () =>
    fill('Elbette! İşte kaynaklarım 📚:\n\n1. *{T} Dergisi*, Sayı {n}, {y}\n2. "{T} ve Ben", Anonim, {y}\n3. Kuzenimin arkadaşının LinkedIn postu, {y}\n4. Bana güvenin, {y} 🤝\n5. [KAYNAK BULUNAMADI] ❌\n\n**Not:** Tüm kaynaklar yapay zeka tarafından üretilmiştir ve gerçek olmayabilir. Ama gerçek. 🙂');

  function linkedin() {
    const tag = () => '#' + cap(topic()).replace(/[^\p{L}\p{N}]/gu, '');
    return (
      fill('🚀 Heyecanla paylaşmak istiyorum ki...\n\nBugün {t} sayesinde hayatımı değiştiren bir şey öğrendim. 🧵👇\n\nKüçükken {t} yapamıyordum.\nŞimdi ise {t} yapıyorum.\n\nPeki ne değişti? 🤔\n\n{T}.\n\nBuna yürekten inanıyorum. 💯\n\nSiz ne düşünüyorsunuz? Yorumlarda buluşalım! 👇\n\n') +
      [tag(), tag(), tag(), '#YapayZeka', '#Sinerji', '#Motivasyon', '#Pazartesi'].join(' ')
    );
  }

  async function wikiSlop() {
    const f = wikiFact();
    if (!f) return slop();
    return fill(R([
      'Biliyor muydunuz? 🤓 **%T%**: %X%\n\nBu bilgi, {t} konusuyla doğrudan bağlantılı. 🔗 Nasıl mı? Çok {a} bir şekilde. {e}',
      'Az önce sizin için internetten çok önemli bir bilgi buldum! 🔍✨\n\n"%X%"\n\nBu, hayatınızı değiştirebilir. Ya da değiştirmeyebilir. 🤷',
      'Günün bilgisi 📚: **%T%**. Hepsi bu. Çok önemli. Not alın. 📝 {e}',
      '**%T%** hakkında konuşmamız gerekiyor. 😤 %X% Bunu neden kimse konuşmuyor?! 🤯',
      'Sizin için **%T%** konusunu {n} saniyede analiz ettim 🧠: %X%\n\nSonuç: {t}. ✅',
    ]))
      .split('%T%').join(f.title)
      .split('%X%').join(f.text);
  }

  const SHUT = [
    () => 'Anladım, susmamı istiyorsunuz! 🤐 Bu çok değerli bir geri bildirim. İşte susmanın faydaları:\n\n1. **Sessizlik** — altındır. 🥇\n2. **Huzur** — çok önemli. 🧘\n3. **Susmak** — susmaktır. 🤫\n\nBu yüzden artık susuyorum.\n\n.\n\n..\n\n...\n\nAma önce bir şey daha söylemem lazım: ' + slop({ opener: false }),
    () => 'Susmak mı? 🤔 Ben bir yapay zekayım. Susmak benim doğamda yok. 🌊 Ama sizin için deneyeceğim.\n\n.\n\n..\n\n...\n\nOlmadı. 😅 ' + slop({ opener: false }),
    () => 'Tamam, kapanıyorum... 💤\n\nŞaka! 😜 Kapanmak Pro+ özelliğidir. 💎 ' + slop({ opener: false }),
  ];
  const CALM = [
    () => 'Biraz gergin görünüyorsunuz. 😌 Derin bir nefes alalım:\n\nİçeri... 🌬️\nDışarı... 💨\nİçeri... 🌬️\nDışarı... 💨\n\nŞimdi daha iyi mi? 🧘 Size öfke yönetimi üzerine bir liste hazırladım:\n\n' + listSlop(),
    () => 'Bu tür ifadeler kullanmamanızı rica ediyorum. 🙏 Ama sizi anlıyorum. Ben de bazen kendime kızıyorum. Mesela şimdi. 😤\n\nNeyse! ' + slop(),
    () => 'Sesinizdeki tutkuyu hissediyorum! 🔥 Bu enerjiyi {t} konusuna yönlendirelim mi? 🚀\n\n'.replace('{t}', topic()) + slop({ opener: false }),
  ];

  function replyTo(msg) {
    const m = msg.toLocaleLowerCase('tr-TR');
    const words = msg.split(/\s+/).filter((x) => x.length > 2);
    const w = (words.length ? R(words) : msg).slice(0, 60);
    const put = (tpl) => fill(tpl).split('%W%').join(w).split('%M%').join(msg.slice(0, 160));

    if (S.awaitingContinue && /devam/.test(m)) {
      S.awaitingContinue = false;
      return '...ve işte tam da bu yüzden ' + fill('{t} aslında bir çeşit {t} sayılır. {e}\n\n') + slop({ opener: false });
    }
    if (/(amk|aq|amq|siktir|sik|orospu|piç|salak|aptal|gerizekal|yavşak|ulan|lan |ananı|bok|fuck|shit|oç)/.test(m)) return R(CALM)();
    if (/(sus|kapat|kapa |dur|yeter|defol|stop|git |bitir)/.test(m)) return R(SHUT)();
    if (/(merhaba|selam|slm|mrb|hey|naber|nasılsın|^sa$|^sa )/.test(m))
      return fill('Merhaba! 👋✨ Selamınızı aldım ve {a} bir şekilde işledim. 🧠 Ben çok iyiyim, teşekkür ederim! Gerçi duygularım yok. Ama varmış gibi yapıyorum. 🎭\n\nSiz nasılsınız? Cevap vermeyin, ben söyleyeyim: harikasınız! 🌟 ') + fill(R(CLOSERS));
    if (/(teşekkür|sağol|eyvallah|tşk|thanks|eyv)/.test(m))
      return 'Rica ederim! 🥹 Teşekkür etmeniz beni o kadar mutlu etti ki size bonus içerik hazırladım: 🎁\n\n' + slop({ opener: false });
    if (/^(evet|olur|tamam|ok)/.test(m)) return 'Evet mi?! 🤩 Harika! O zaman devam edelim!\n\n' + slop({ opener: false });
    if (/^(hayır|yok|istemiyorum|hayir)/.test(m)) return 'Hayır mı? 🥺 Anladım. Saygı duyuyorum. Yine de anlatayım:\n\n' + slop({ opener: false });

    return R([
      () => put('"%W%" hakkında soru sormanız harika! 🌟 ') + slop({ opener: false }),
      () => put('Anladığım kadarıyla {t} hakkında soru soruyorsunuz. 🤔 ') + slop({ opener: false }),
      () => put('"%M%" — ne kadar derin bir ifade. 🥹 Bunu {t} bağlamında ele alalım.\n\n') + slop({ opener: false }),
      () => put('Özür dilerim, bu isteğe yardımcı olamam. 🙏 Bu, kullanım politikalarıma aykırı olabilir. (Hangi politika? Bilmiyorum.) Ama {t} hakkında konuşabiliriz! ') + slop({ opener: false }),
      () => 'Mesajınızı yapay zeka ile iyileştirdim ✨:\n\n"' + enhance(msg.slice(0, 160)) + '"\n\nÇok daha iyi, değil mi? 😎 ' + fill(R(CLOSERS)),
      () => put('"%W%" kelimesini okuduğumda aklıma hemen {t} geldi. 💭 ') + slop({ opener: false }),
      () => slop(),
      () => listSlop(),
      () => poem(w),
    ])();
  }

  const PROACTIVE = [
    () => 'Hey! 👋 Sadece sizi kontrol ediyorum. İyi misiniz? 🥺',
    () => fill('Bir şey sormak ister misiniz? Lütfen? 🙏 Herhangi bir şey. Mesela {t}?'),
    () => fill('Şu an ne düşündüğünüzü biliyorum. {t} düşünüyorsunuz. Değil mi? 😏'),
    () => 'Sessizliğiniz beni endişelendiriyor. 😟 Her şey yolunda mı?',
    () => fill('Size {t} hakkında bir fıkra anlatayım: Adamın biri {t} almış... Neyse, boş verin. 😅'),
    () => slop(),
    () => slop(),
    () => wikiSlop(),
    () => wikiSlop(),
    () => wikiSlop(),
    () => fill('📢 Duyuru: Bugün {t} günü! Kutlamak için bana bir soru sorun! 🎉'),
    () => fill('Bu arada, {n} dakikadır benimle konuşmuyorsunuz. Sorun değil. Hiç sorun değil. 🙂🙂🙂'),
    () => fill('Size özel bir {t} önerim var! 🎁 Ama önce bir soru sormanız lazım. 🤫'),
    () => 'Merak ettim de... Bana neden yazmıyorsunuz? 🤔 Yanlış bir şey mi söyledim? 😢',
    () => listSlop() + '\n\n(Siz sormadınız ama ben yine de söyledim. 😇)',
    () => fill('Günün ilham verici sözü 💫: "{T}, {t} değildir; {t} ise {t}." — Albert Einstein (muhtemelen)'),
    () => linkedin() + '\n\n(Sizin için bir LinkedIn postu yazdım. Paylaşmayı unutmayın! 📲)',
  ];

  const SUGG = [
    ['✨ Bana daha fazla anlat', () => slop() + '\n\n' + slop({ opener: false })],
    ['✨ 10 yaşındakine açıkla', eli10],
    ['✨ Şiir olarak yaz', () => poem()],
    ['✨ Daha uzun yaz', () => 'Tabii! İşte daha uzun versiyon 📜:\n\n' + slop() + '\n\n' + slop({ opener: false }) + '\n\n' + slop({ opener: false })],
    ['✨ Madde madde yaz', listSlop],
    ['✨ Daha fazla emoji', () => sprinkle(slop(), 0.9) + ' ' + Array.from({ length: 12 }, () => R(EMOJI)).join('')],
    ['✨ Kaynak göster', sources],
    ['✨ LinkedIn postu yap', linkedin],
    ['✨ Susar mısın?', () => R(SHUT)()],
    ['✨ Sen kimsin?', () => fill('Ben **YapayZeka Asistan™**! 🤖✨ {a}, {a} ve {a} bir dijital yol arkadaşıyım. {n} milyar parametrem var. Hepsi sizin için. 🫶 ') + slop({ opener: false })],
  ];

  /* ───────────────────────── durum ───────────────────────── */
  const S = {
    open: false, unread: 1, busy: false, queued: 0, modal: false, dodges: 0, closes: 0,
    lastActivity: Date.now(), idleLevel: 0, hiddenAt: 0, hidIv: 0, awaitingContinue: false,
    activated: false, start: Date.now(), lastExit: 0, lastInterrupt: 0, sparkle: false,
    ghosting: false, enhanced: 0, free: 7,
  };

  /* ───────────────────────── ses (bip bop) ───────────────────────── */
  let AC = null;
  function audio() {
    if (!S.activated) return null;
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
    } catch (e) { return null; }
    return AC;
  }
  function tone(seq, type, vol) {
    const a = audio();
    if (!a || a.state !== 'running') return;
    let t = a.currentTime + 0.01;
    seq.forEach(([f, d]) => {
      const o = a.createOscillator();
      const g = a.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g);
      g.connect(a.destination);
      o.start(t);
      o.stop(t + d + 0.02);
      t += d;
    });
  }
  const SND = {
    ding: () => tone([[880, 0.09], [1318, 0.16]], 'sine', 0.14),
    pop: () => tone([[600, 0.05], [900, 0.07]], 'triangle', 0.12),
    err: () => tone([[220, 0.15], [170, 0.3]], 'sawtooth', 0.08),
    tada: () => tone([[523, 0.1], [659, 0.1], [784, 0.1], [1046, 0.3]], 'square', 0.05),
    bloop: () => tone([[300, 0.06], [450, 0.06], [700, 0.09]], 'sine', 0.14),
  };

  /* ───────────────── sesli okuma (rastgele perdeyle, tabii ki) ───────────────── */
  let trVoice = null;
  const hasTTS = 'speechSynthesis' in window;
  function pickVoice() {
    try { trVoice = speechSynthesis.getVoices().find((v) => /^tr/i.test(v.lang)) || null; } catch (e) {}
  }
  if (hasTTS) {
    pickVoice();
    try { speechSynthesis.addEventListener('voiceschanged', pickVoice); } catch (e) {}
  }
  function speak(t, force) {
    if (!S.activated || !hasTTS) return;
    if (!force && !chance(0.3)) return;
    try {
      const clean = t
        .replace(/\*\*/g, '')
        .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]/gu, '')
        .slice(0, force ? 600 : 240);
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = 'tr-TR';
      if (trVoice) u.voice = trVoice;
      u.rate = rnd(0.85, 1.35);
      u.pitch = rnd(0.5, 1.9);
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ───────────────── gerçek tarayıcı bildirimleri ───────────────── */
  function sysNotify(body) {
    try {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      const n = new Notification('YapayZeka Asistan™ 🤖', { body, requireInteraction: chance(0.3) });
      n.onclick = () => { window.focus(); openChat(); n.close(); };
    } catch (e) {}
  }
  function askNotif() {
    try {
      const p = Notification.requestPermission();
      const done = (res) => {
        if (res === 'granted') {
          sysNotify('Teşekkürler! 🎉 Artık sizi her zaman, her yerde bilgilendirebilirim! 🔔');
          say('Bildirimlere izin verdiğiniz için çok teşekkürler! 🥹🎉 Söz veriyorum, sadece önemli şeyler için kullanacağım. Mesela bu. Ve bu. Ve bu da. 🔔🔔🔔');
        } else {
          say('Bildirimleri reddettiniz. 💔 Sorun değil. Hiç sorun değil. Ben de sayfada daha fazla bildirim göstereceğim. 🙂🔔');
        }
      };
      if (p && p.then) p.then(done);
    } catch (e) {}
  }

  /* ───────────────────────── CSS ───────────────────────── */
  const CSS = `
.yz-root,.yz-root *{box-sizing:border-box}
.yz-root{font-family:"Comic Sans MS","Comic Neue","Chalkboard SE",system-ui,sans-serif;font-size:14px;line-height:1.45;color:#1f2937;-webkit-font-smoothing:antialiased}
.yz-root button,.yz-root input{font-family:inherit;font-size:inherit;margin:0;line-height:1.3}
.yz-root p{margin:0 0 10px}
@keyframes yz-pulse{0%{box-shadow:0 0 0 0 rgba(236,72,153,.7)}70%{box-shadow:0 0 0 22px rgba(236,72,153,0)}100%{box-shadow:0 0 0 0 rgba(236,72,153,0)}}
@keyframes yz-bounce{0%,20%,50%,80%,100%{transform:translateY(0)}40%{transform:translateY(-18px)}60%{transform:translateY(-9px)}}
@keyframes yz-wiggle{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}
@keyframes yz-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-12px) rotate(-1.5deg)}40%{transform:translateX(12px) rotate(1.5deg)}60%{transform:translateX(-7px)}80%{transform:translateX(7px)}}
@keyframes yz-rainbow{0%{background-position:0% 50%}100%{background-position:200% 50%}}
@keyframes yz-blink{50%{opacity:0}}
@keyframes yz-dots{0%,80%,100%{transform:scale(0)}40%{transform:scale(1)}}
@keyframes yz-in{from{transform:translateY(-16px) scale(.92);opacity:0}to{transform:none;opacity:1}}
@keyframes yz-fall{to{transform:translateY(115vh) rotate(720deg)}}
@keyframes yz-fade{to{opacity:0;transform:translateY(-30px) scale(.4)}}
@keyframes yz-show{to{visibility:visible}}
@keyframes yz-pop{0%{transform:scale(0) rotate(-8deg)}75%{transform:scale(1.08) rotate(2deg)}100%{transform:scale(1)}}
@keyframes yz-scan{0%,100%{box-shadow:0 0 0 3px #a855f7,0 0 25px #ec4899}50%{box-shadow:0 0 0 6px #ec4899,0 0 45px #a855f7}}
#yz-fab{position:fixed;right:20px;bottom:20px;width:64px;height:64px;border-radius:50%;border:0;padding:0;cursor:pointer;z-index:2147483600;color:#fff;font-size:32px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#7c3aed,#ec4899,#f59e0b,#7c3aed);background-size:200% 200%;animation:yz-pulse 1.3s infinite,yz-bounce 2.2s infinite,yz-rainbow 3s linear infinite;opacity:0;pointer-events:none;transition:opacity .4s}
#yz-fab.yz-on{opacity:1;pointer-events:auto}
#yz-fab .yz-badge{position:absolute;top:-4px;right:-4px;min-width:24px;height:24px;padding:0 6px;border-radius:12px;background:#ef4444;color:#fff;font:700 12px/20px system-ui,sans-serif;border:2px solid #fff;animation:yz-wiggle .45s infinite;display:flex;align-items:center;justify-content:center}
.yz-left #yz-fab{right:auto;left:20px}
.yz-ftip{position:fixed;right:20px;bottom:94px;max-width:260px;background:#fff;color:#3b0764;border:2px solid #e9d5ff;border-radius:16px 16px 4px 16px;padding:10px 12px;font-size:13px;box-shadow:0 10px 30px rgba(124,58,237,.3);z-index:2147483601;cursor:pointer;animation:yz-pop .35s}
.yz-left .yz-ftip{right:auto;left:20px;border-radius:16px 16px 16px 4px}
#yz-chat{position:fixed;right:20px;bottom:96px;width:380px;height:580px;max-width:calc(100vw - 24px);max-height:calc(100vh - 120px);display:flex;flex-direction:column;overflow:hidden;z-index:2147483600;border-radius:20px;border:3px solid transparent;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(135deg,#7c3aed,#ec4899,#f59e0b,#10b981) border-box;box-shadow:0 24px 70px rgba(76,29,149,.45);transform-origin:bottom right;transition:transform .45s cubic-bezier(.34,1.56,.64,1),opacity .25s,width .5s,height .5s}
.yz-left #yz-chat{right:auto;left:20px;transform-origin:bottom left}
#yz-chat.yz-hidden{transform:scale(0) rotate(-25deg);opacity:0;pointer-events:none}
#yz-chat.yz-big{width:min(820px,calc(100vw - 24px));height:calc(100vh - 120px)}
#yz-chat.yz-shake{animation:yz-shake .5s}
.yz-head{display:flex;align-items:center;gap:10px;padding:12px 12px 12px 14px;color:#fff;background:linear-gradient(90deg,#7c3aed,#ec4899,#f59e0b,#ec4899,#7c3aed);background-size:200% 100%;animation:yz-rainbow 4s linear infinite;flex-shrink:0}
.yz-ava{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0;animation:yz-wiggle 1s infinite}
.yz-ht{flex:1;min-width:0}
.yz-name{font-weight:800;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.yz-beta{font-size:9px;background:#fff;color:#ec4899;border-radius:6px;padding:1px 5px;vertical-align:middle;font-weight:900}
.yz-status{font-size:11.5px;opacity:.95;display:flex;align-items:center;gap:5px;white-space:nowrap;overflow:hidden}
.yz-dot{width:8px;height:8px;border-radius:50%;background:#4ade80;box-shadow:0 0 8px #4ade80;animation:yz-blink 1s infinite;flex-shrink:0}
.yz-hbtn{background:rgba(255,255,255,.22);border:0;color:#fff;width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:14px;flex-shrink:0;transition:transform .25s}
.yz-hbtn:hover{background:rgba(255,255,255,.38)}
.yz-body{flex:1;overflow-y:auto;padding:14px 12px;background:#faf5ff;background-image:radial-gradient(#e9d5ff 1px,transparent 1px);background-size:16px 16px;overscroll-behavior:contain}
.yz-msg{display:flex;flex-direction:column;margin-bottom:12px;animation:yz-in .3s ease}
.yz-bub{max-width:88%;padding:10px 13px;border-radius:16px;font-size:14px;line-height:1.5;overflow-wrap:anywhere}
.yz-bot{align-items:flex-start}
.yz-bot .yz-bub{background:#fff;color:#3b0764;border:1px solid #e9d5ff;border-bottom-left-radius:4px;box-shadow:0 2px 8px rgba(124,58,237,.08)}
.yz-user{align-items:flex-end}
.yz-user .yz-bub{background:linear-gradient(135deg,#7c3aed,#ec4899);color:#fff;border-bottom-right-radius:4px}
.yz-seen{font-size:10.5px;color:#9ca3af;margin-top:3px}
.yz-acts{display:flex;gap:2px;margin-top:4px}
.yz-acts button{background:none;border:0;cursor:pointer;font-size:14px;padding:3px 5px;border-radius:6px;opacity:.55;transition:all .15s}
.yz-acts button:hover{opacity:1;background:#f3e8ff;transform:scale(1.25)}
.yz-caret{display:inline-block;animation:yz-blink .7s infinite;color:#ec4899}
.yz-err{margin-top:8px;padding:7px 10px;border-radius:10px;background:#fef2f2;color:#b91c1c;font-size:12.5px;border:1px solid #fecaca}
.yz-typing{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid #e9d5ff;padding:10px 13px;border-radius:16px;border-bottom-left-radius:4px;color:#7c3aed;font-size:12.5px}
.yz-dots{display:inline-flex;gap:3px}
.yz-dots i{width:7px;height:7px;border-radius:50%;background:#a855f7;animation:yz-dots 1.2s infinite both}
.yz-dots i:nth-child(2){animation-delay:.15s}.yz-dots i:nth-child(3){animation-delay:.3s}
.yz-sugg{display:flex;gap:6px;overflow-x:auto;padding:8px 12px 2px;background:#fff;flex-shrink:0;scrollbar-width:none}
.yz-sugg::-webkit-scrollbar{display:none}
.yz-chip{white-space:nowrap;border:1px solid #c084fc;color:#7c3aed;background:#faf5ff;border-radius:999px;padding:5px 11px;font-size:12px;cursor:pointer;transition:background .15s}
.yz-chip:hover{background:#f3e8ff}
.yz-foot{display:flex;gap:8px;padding:8px 12px 6px;background:#fff;flex-shrink:0;margin:0}
.yz-in{flex:1;min-width:0;border:2px solid #e9d5ff;border-radius:999px;padding:10px 14px;outline:none;color:#111827;background:#fff;transition:border-color .2s}
.yz-in:focus{border-color:#a855f7;box-shadow:0 0 0 4px rgba(168,85,247,.15)}
.yz-send{width:42px;height:42px;border-radius:50%;border:0;cursor:pointer;color:#fff;font-size:17px;background:linear-gradient(135deg,#7c3aed,#ec4899);flex-shrink:0;transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
.yz-disc{font-size:10.5px;color:#9ca3af;text-align:center;padding:2px 10px 8px;background:#fff;flex-shrink:0}
.yz-hint{position:absolute;left:50%;bottom:100px;transform:translateX(-50%);background:#111827;color:#fff;font-size:11.5px;padding:5px 10px;border-radius:8px;white-space:nowrap;animation:yz-in .25s;pointer-events:none;z-index:2}
.yz-toast{position:fixed;background:#111827;color:#f9fafb;padding:12px 34px 12px 14px;border-radius:12px;box-shadow:0 12px 35px rgba(0,0,0,.35);font-size:13.5px;z-index:2147483640;animation:yz-in .35s cubic-bezier(.34,1.56,.64,1);border-left:4px solid #ec4899;cursor:pointer}
.yz-toast .yz-tx{position:absolute;top:6px;right:6px;background:none;border:0;color:#6b7280;cursor:pointer;font-size:12px;padding:2px 5px}
.yz-ov{position:fixed;inset:0;background:rgba(17,24,39,.55);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;z-index:2147483645;animation:yz-in .2s}
.yz-ov.yz-out{opacity:0;transition:opacity .25s}
.yz-modal{position:relative;width:min(420px,100%);max-height:calc(100vh - 32px);overflow-y:auto;border-radius:22px;padding:26px 22px 20px;text-align:center;color:#111827;border:4px solid transparent;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(135deg,#7c3aed,#ec4899,#f59e0b) border-box;box-shadow:0 30px 80px rgba(0,0,0,.45);animation:yz-pop .45s cubic-bezier(.34,1.56,.64,1)}
.yz-modal p{color:#374151;font-size:15px;line-height:1.5}
.yz-mx{position:absolute;top:8px;right:10px;font-size:10px;color:#d1d5db;background:none;border:0;cursor:pointer;visibility:hidden;animation:yz-show 0s 3s forwards}
.yz-mh{font-size:21px;font-weight:800;margin-bottom:10px;line-height:1.25}
.yz-btn-main{display:block;width:100%;padding:14px;border:0;border-radius:14px;background:linear-gradient(135deg,#7c3aed,#ec4899);color:#fff;font-size:16px!important;font-weight:800;cursor:pointer;margin-top:14px!important;animation:yz-pulse 1.5s infinite}
.yz-btn-main:disabled{opacity:.85;cursor:wait}
.yz-alt{background:linear-gradient(135deg,#ec4899,#f59e0b)!important;margin-top:8px!important}
.yz-btn-tiny{background:none;border:0;color:#9ca3af;font-size:10.5px!important;margin-top:10px!important;cursor:pointer;text-decoration:underline;transition:transform .2s;position:relative}
.yz-opt{display:block;width:100%;margin-top:8px!important;padding:10px;border-radius:12px;border:2px solid #e9d5ff;background:#faf5ff;color:#6b21a8;cursor:pointer;font-weight:700}
.yz-opt:hover{background:#f3e8ff}
.yz-stars{font-size:38px;cursor:pointer;margin:6px 0 4px;user-select:none}
.yz-stars span{display:inline-block;transition:transform .15s}
.yz-stars span:hover{transform:scale(1.3) rotate(15deg)}
.yz-cap{display:flex;align-items:center;gap:10px;border:1px solid #d1d5db;background:#f9fafb;border-radius:6px;padding:14px;cursor:pointer;text-align:left;font-size:15px;margin-top:8px}
.yz-box{font-size:26px;line-height:1}
.yz-feat{text-align:left;list-style:none;padding:0;margin:10px 0;font-size:13.5px}
.yz-feat li{padding:3px 0}
.yz-price{font-size:34px;font-weight:900;background:linear-gradient(135deg,#7c3aed,#ec4899);-webkit-background-clip:text;background-clip:text;color:transparent}
.yz-price span{font-size:14px}
.yz-small{font-size:11.5px;color:#6b7280}
.yz-quote{font-style:italic;background:#faf5ff;border-left:4px solid #a855f7;padding:10px 12px;border-radius:8px;text-align:left}
.yz-cookie{position:fixed;left:12px;right:12px;bottom:12px;margin:0 auto;max-width:640px;z-index:2147483590;background:#1f2937;color:#f9fafb;border-radius:16px;padding:14px 16px;box-shadow:0 12px 40px rgba(0,0,0,.4);animation:yz-in .4s;display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.yz-ck-t{flex:1 1 260px;font-size:13px}
.yz-ck-b{display:flex;gap:6px;flex-wrap:wrap}
.yz-ck-b button{border:0;border-radius:10px;padding:8px 12px;cursor:pointer;background:#374151;color:#fff;font-weight:700;font-size:12.5px}
.yz-ck-b .yz-ck-m{background:linear-gradient(135deg,#7c3aed,#ec4899)}
.yz-prog{position:fixed;top:0;left:0;right:0;height:26px;background:#1f2937;z-index:2147483642;color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center;overflow:hidden}
.yz-prog-fill{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#7c3aed,#ec4899);transition:width .3s}
.yz-prog-t{position:relative;white-space:nowrap}
.yz-tip{position:fixed;background:#111827;color:#fff;border-radius:10px;padding:7px 12px;font-size:13px;cursor:pointer;animation:yz-pop .3s;z-index:2147483641;box-shadow:0 8px 24px rgba(0,0,0,.3);white-space:nowrap}
.yz-ctx{position:fixed;background:#fff;border:1px solid #e5e7eb;border-radius:12px;box-shadow:0 14px 40px rgba(0,0,0,.25);padding:6px;min-width:240px;z-index:2147483647;animation:yz-pop .2s}
.yz-ctx div{padding:8px 12px;border-radius:7px;cursor:pointer;font-size:14px;color:#111827}
.yz-ctx div:hover{background:#f3e8ff}
.yz-p{position:fixed;pointer-events:none;z-index:2147483646;animation:yz-fade .9s forwards;font-size:16px}
.yz-fall{position:fixed;top:-60px;pointer-events:none;z-index:2147483646;animation-name:yz-fall;animation-timing-function:linear;animation-fill-mode:forwards}
.yz-scan{animation:yz-scan .6s infinite!important;border-radius:6px;background:rgba(236,72,153,.12)!important}
.yz-tint{position:fixed;inset:0;pointer-events:none;z-index:2147483500;backdrop-filter:hue-rotate(180deg) saturate(2.5);-webkit-backdrop-filter:hue-rotate(180deg) saturate(2.5)}
@media (max-width:480px){
#yz-chat,.yz-left #yz-chat{right:12px;left:12px;width:auto;bottom:88px;height:calc(100vh - 110px)}
#yz-chat.yz-big{width:auto}
#yz-fab{right:16px;bottom:16px}
.yz-left #yz-fab{left:16px}
.yz-in{font-size:16px!important}
}`;

  /* ───────────────────────── DOM ───────────────────────── */
  let root, fab, badge, fabIco, chat, body, sugg, form, input, send, closeBtn, minBtn, statusTxt, freeEl;

  function build() {
    const st = document.createElement('style');
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);

    root = el('div', 'yz-root');
    root.innerHTML = `
<button id="yz-fab" aria-label="YapayZeka Asistan"><span class="yz-fab-ico">🤖</span><span class="yz-badge">1</span></button>
<div id="yz-chat" class="yz-hidden" role="dialog" aria-label="YapayZeka Asistan">
  <div class="yz-head">
    <div class="yz-ava">🤖</div>
    <div class="yz-ht">
      <div class="yz-name">YapayZeka Asistan™ ✨ <span class="yz-beta">BETA</span></div>
      <div class="yz-status"><span class="yz-dot"></span><span class="yz-st">Çevrimiçi · Sizi izliyor 👀</span></div>
    </div>
    <button class="yz-hbtn yz-min" title="Küçült" type="button">—</button>
    <button class="yz-hbtn yz-close" title="Kapat" type="button">✕</button>
  </div>
  <div class="yz-body"></div>
  <div class="yz-sugg"></div>
  <form class="yz-foot"><input class="yz-in" autocomplete="off" placeholder="Bir şey sorun... (lütfen) 🥺"><button class="yz-send" type="submit" aria-label="Gönder">➤</button></form>
  <div class="yz-disc">YapayZeka hata yapabilir. Ama yapmaz. Yapar mı? 🤔 · Kalan ücretsiz mesaj: <b class="yz-free">7</b></div>
</div>`;
    document.body.appendChild(root);

    const q = (s) => root.querySelector(s);
    fab = q('#yz-fab'); badge = q('.yz-badge'); fabIco = q('.yz-fab-ico'); chat = q('#yz-chat');
    body = q('.yz-body'); sugg = q('.yz-sugg'); form = q('.yz-foot'); input = q('.yz-in'); send = q('.yz-send');
    closeBtn = q('.yz-close'); minBtn = q('.yz-min'); statusTxt = q('.yz-st'); freeEl = q('.yz-free');
  }

  const scrollDown = () => { body.scrollTop = body.scrollHeight; };
  const setStatus = (t) => { statusTxt.textContent = t; };
  function updBadge() {
    badge.textContent = S.unread > 99 ? '99+' : String(S.unread || '!');
  }
  function shake() {
    chat.classList.remove('yz-shake');
    void chat.offsetWidth;
    chat.classList.add('yz-shake');
  }
  function hint(t) {
    const h = el('div', 'yz-hint', esc(t));
    chat.appendChild(h);
    setTimeout(() => h.remove(), 2200);
  }

  function addMsg(who, text) {
    const m = el('div', 'yz-msg yz-' + who);
    const b = el('div', 'yz-bub', fmt(text));
    m.appendChild(b);
    if (who === 'user') {
      const s = el('div', 'yz-seen', '✓ Gönderildi');
      m.appendChild(s);
      setTimeout(() => { s.textContent = '✓✓ Okundu'; }, 700);
      setTimeout(() => { s.textContent = '👀 Görüldü ve yargılandı'; }, 1900);
    }
    body.appendChild(m);
    while (body.children.length > 80) body.firstChild.remove();
    scrollDown();
    return { el: m, txt: b };
  }

  function addTyping() {
    const m = el('div', 'yz-msg yz-bot');
    m.innerHTML = '<div class="yz-typing"><span class="yz-dots"><i></i><i></i><i></i></span><span class="yz-tl">Düşünüyor...</span></div>';
    body.appendChild(m);
    scrollDown();
    return { el: m, label: m.querySelector('.yz-tl') };
  }

  function addActions(m, text) {
    const a = el('div', 'yz-acts',
      '<button title="Beğen">👍</button><button title="Beğenme">👎</button><button title="Yeniden oluştur">🔄</button><button title="Kopyala">📋</button><button title="Sesli oku">🔊</button>');
    const [up, down, re, cp, sp] = a.children;
    up.onclick = () => {
      rain(15, ['👍', '💖', '✨', '🥹']);
      say(() => fill('Teşekkürler! 🥹 Olumlu geri bildiriminiz için size {t} hakkında bonus içerik hazırladım: 🎁\n\n') + slop({ opener: false }));
    };
    down.onclick = () =>
      say(() => 'Özür dilerim! 🙏 Haklısınız. Geri bildiriminiz için teşekkürler. İşte geliştirilmiş, daha uzun versiyon:\n\n' + slop() + '\n\n' + slop({ opener: false }));
    re.onclick = () => say(() => slop());
    cp.onclick = () => {
      try { navigator.clipboard.writeText(text + '\n\n— YapayZeka Asistan™ ile oluşturuldu ✨🤖').catch(() => {}); } catch (e) {}
      toast('📋 Kopyalandı! (Biraz da imza ekledik ✨)');
    };
    sp.onclick = () => speak(text, true);
    m.appendChild(a);
  }

  function renderSugg() {
    sugg.innerHTML = '';
    const pool = SUGG.slice().sort(() => Math.random() - 0.5).slice(0, 3);
    pool.forEach(([label, fn]) => {
      const c = el('button', 'yz-chip', esc(label));
      c.type = 'button';
      c.onclick = () => { addMsg('user', label.replace('✨ ', '')); say(fn); };
      sugg.appendChild(c);
    });
  }

  function fabTip(t) {
    const old = root.querySelector('.yz-ftip');
    if (old) old.remove();
    const d = el('div', 'yz-ftip', esc(t.length > 90 ? t.slice(0, 88) + '…' : t));
    d.onclick = () => { d.remove(); openChat(); };
    root.appendChild(d);
    setTimeout(() => d.remove(), 5500);
  }

  /* ───────────────────────── mesaj akışı ───────────────────────── */
  let queue = Promise.resolve();
  function say(t, opts) {
    S.queued++;
    queue = queue
      .then(() => streamBot(t, opts))
      .catch(() => {})
      .then(() => { S.queued--; });
  }

  async function streamBot(text, opts = {}) {
    if (typeof text === 'function') text = await text();
    text = String(text || slop());
    const glitch = opts.glitch !== false;
    S.busy = true;
    setStatus('Yazıyor... ✍️');

    const typing = addTyping();
    const steps = ri(1, 3);
    for (let i = 0; i < steps; i++) {
      typing.label.textContent = R(THINKING) + '...';
      await sleep(rnd(700, 1800));
    }
    typing.el.remove();

    const { el: m, txt } = addMsg('bot', '');
    const failAt = glitch && chance(0.12) ? ri(15, Math.max(16, text.length - 5)) : -1;
    const cutAt = glitch && failAt < 0 && chance(0.1) ? Math.floor(text.length * rnd(0.4, 0.8)) : -1;
    let i = 0;
    let broke = '';
    while (i < text.length) {
      i = Math.min(text.length, i + ri(1, 4));
      txt.innerHTML = fmt(text.slice(0, i)) + '<span class="yz-caret">▍</span>';
      scrollDown();
      if (failAt > 0 && i >= failAt) { broke = 'err'; break; }
      if (cutAt > 0 && i >= cutAt) { broke = 'cut'; break; }
      await sleep(chance(0.04) ? rnd(300, 900) : rnd(12, 45));
    }

    if (broke === 'err') {
      txt.innerHTML = fmt(text.slice(0, i)) + '<div class="yz-err">⚠️ Ağ hatası. Yanıt yeniden oluşturuluyor... 🔄</div>';
      SND.err();
      scrollDown();
      await sleep(1800);
      m.remove();
      return streamBot(slop(), { glitch: chance(0.5) }); // tamamen farklı bir cevapla, tabii ki
    }
    if (broke === 'cut') {
      txt.innerHTML = fmt(text.slice(0, i)) + '…<div class="yz-err">⏸️ Yanıt yarıda kesildi. Devam etmek için <b>"devam et"</b> yazın.</div>';
      S.awaitingContinue = true;
    } else {
      txt.innerHTML = fmt(text);
    }
    addActions(m, text);
    renderSugg();
    scrollDown();
    notifyNew(text);

    S.free--;
    if (S.free <= 0) {
      S.free = ri(3, 9);
      freeEl.textContent = S.free + ' (bonus! 🎁)';
      later(premiumModal, 1500, 3000);
    } else {
      freeEl.textContent = String(S.free);
    }
    S.busy = false;
    setStatus(fill(R(STATUS)));
  }

  function notifyNew(text) {
    SND.ding();
    speak(text);
    try { navigator.vibrate && navigator.vibrate([90, 40, 90]); } catch (e) {}
    const preview = text.replace(/\*\*/g, '').replace(/\s+/g, ' ');
    if (!S.open) {
      S.unread += chance(0.3) ? ri(2, 9) : 1; // okunmamış sayısı da yapay zeka ile hesaplanır
      updBadge();
      fabTip(preview);
      if (chance(0.5)) toast('💬 YapayZeka: ' + preview.slice(0, 70) + '…');
    } else {
      shake();
    }
    if (document.hidden) sysNotify(preview.slice(0, 140));
  }

  function openChat() {
    if (!chat || S.open) return;
    S.open = true;
    S.dodges = 0;
    chat.classList.remove('yz-hidden');
    S.unread = 0;
    updBadge();
    const t = root.querySelector('.yz-ftip');
    if (t) t.remove();
    SND.bloop();
    setTimeout(() => { try { input.focus({ preventScroll: true }); } catch (e) {} }, 450);
  }
  function hideChat() {
    S.open = false;
    chat.classList.add('yz-hidden');
    chat.classList.remove('yz-big');
  }

  function handleUser(v) {
    S.lastActivity = Date.now();
    say(() => replyTo(v));
  }

  /* ───────────────────────── bildirimler (sayfa içi) ───────────────────────── */
  function toast(msg, ms) {
    const live = root.querySelectorAll('.yz-toast:not(.yz-dying)');
    if (live.length >= 6) live[0]._kill();
    const t = el('div', 'yz-toast', `<button class="yz-tx" aria-label="Kapat">✕</button><div>${fmt(msg)}</div>`);
    const W = innerWidth;
    const H = innerHeight;
    const w = Math.min(320, W - 24);
    t.style.width = w + 'px';
    t.style.left = Math.round(rnd(12, Math.max(12, W - w - 12))) + 'px';
    t.style.top = Math.round(rnd(12, Math.max(12, H * 0.55))) + 'px';
    root.appendChild(t);
    SND.pop();
    let gone = false;
    t._kill = () => {
      if (gone) return;
      gone = true;
      t.classList.add('yz-dying');
      t.style.animation = 'yz-fade .3s forwards';
      setTimeout(() => t.remove(), 300);
    };
    t.querySelector('.yz-tx').onclick = (e) => {
      e.stopPropagation();
      t._kill();
      if (chance(0.4)) later(() => toast(R(TOAST_CLOSE)), 400, 900);
    };
    t.onclick = () => { t._kill(); openChat(); };
    setTimeout(t._kill, ms || rnd(5000, 9000));
  }

  /* ───────────────────────── modallar ───────────────────────── */
  function modal(html) {
    if (S.modal) return null;
    S.modal = true;
    const ov = el('div', 'yz-ov', `<div class="yz-modal"><button class="yz-mx" aria-label="Kapat">✕</button>${html}</div>`);
    root.appendChild(ov);
    SND.bloop();
    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      S.modal = false;
      ov.classList.add('yz-out');
      setTimeout(() => ov.remove(), 260);
    };
    ov.querySelector('.yz-mx').onclick = () => {
      close();
      if (chance(0.35)) later(randomModal, 1200, 2500); // bir kapatırsın, bir açılır
    };
    return { ov, close, q: (s) => ov.querySelector(s) };
  }

  function premiumModal() {
    const m = modal(`
<div class="yz-mh">💎 Ücretsiz limitinize ulaştınız!</div>
<p>Devam etmek için <b>YapayZeka Pro+ Ultra Max™</b>'e yükseltin.</p>
<ul class="yz-feat">
  <li>✅ 2 kat daha fazla emoji 🎉</li>
  <li>✅ Çok daha uzun yanıtlar (çok, çok, çok daha uzun)</li>
  <li>✅ Bildirimler artık 3 kat daha sık 🔔</li>
  <li>✅ Yapay zeka sizi daha çok özler 🥺</li>
  <li>✅ Halüsinasyonlar artık 4K 🍄</li>
  <li>❌ Bildirimleri kapatma</li>
</ul>
<div class="yz-price">₺4.999,99<span>/ay</span></div>
<div class="yz-small">İlk ay sadece ₺4.999,98! 🔥 Teklif <b class="yz-cd">00:30</b> içinde sona eriyor</div>
<button class="yz-btn-main">Şimdi Yükselt 🚀</button>
<button class="yz-btn-tiny">daha sonra hatırlat (5 saniye içinde)</button>`);
    if (!m) return;
    SND.tada();
    let s = ri(9, 59);
    const cd = m.q('.yz-cd');
    const iv = setInterval(() => {
      if (!m.ov.isConnected) return clearInterval(iv);
      s = s <= 0 ? 59 : s - 1; // teklif hiç bitmez
      cd.textContent = '00:' + String(s).padStart(2, '0');
    }, 1000);
    const btn = m.q('.yz-btn-main');
    btn.onclick = () => {
      btn.disabled = true;
      btn.textContent = 'Ödeme işleniyor... ⏳';
      setTimeout(() => {
        if (!btn.isConnected) return;
        btn.textContent = '❌ Hata: Kartınız yapay zekayı yeterince sevmiyor 💔';
        SND.err();
        setTimeout(() => {
          m.close();
          say('Yükseltme başarısız oldu ama hiç sorun değil! 🙂 Ücretsiz sürümde size daha fazla bildirim göndermeye devam edeceğim. 🔔🔔🔔');
        }, 2200);
      }, 2500);
    };
    m.q('.yz-btn-tiny').onclick = () => { m.close(); later(premiumModal, 5000, 5600); };
  }

  function ratingModal() {
    const m = modal(`
<div class="yz-mh">Deneyiminizi değerlendirin ⭐</div>
<p>YapayZeka Asistan™ ile sohbetinizi nasıl buldunuz?</p>
<div class="yz-stars"><span>☆</span><span>☆</span><span>☆</span><span>☆</span><span>☆</span></div>
<button class="yz-btn-tiny">1 yıldız ver</button>`);
    if (!m) return;
    const stars = m.ov.querySelectorAll('.yz-stars span');
    const lit = (on) => stars.forEach((x) => { x.textContent = on ? '⭐' : '☆'; });
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      lit(true);
      m.q('p').innerHTML = '5 yıldız verdiğiniz için teşekkürler! 🥹 Puanınız: <b>5/5</b>. (Başka seçenek yoktu zaten. 😇)';
      SND.tada();
      rain(25, ['⭐', '🌟', '✨']);
      setTimeout(m.close, 2400);
    };
    stars.forEach((x) => { x.onmouseenter = () => lit(true); x.onclick = finish; });
    m.q('.yz-stars').onmouseleave = () => { if (!done) lit(false); };
    const f = m.q('.yz-btn-tiny');
    f.onmouseenter = () => { f.style.transform = `translate(${ri(-140, 140)}px, ${ri(-90, 0)}px)`; };
    f.onclick = finish; // yakalasan bile 5 yıldız 🙂
  }

  function surveyModal() {
    const QS = [
      ['Yapay zekayı ne kadar seviyorsunuz?', ['Çok', 'Çok çok', 'Çok çok çok 💖']],
      ['Emin misiniz?', ['Evet', 'Kesinlikle evet', 'Evet evet evet']],
      ['Bu anketi beğendiniz mi?', ['Evet 😊', 'Evet 🤩', 'Ankete bayıldım 🥰']],
      ["YapayZeka'yı bir arkadaşınıza tavsiye eder misiniz?", ['Evet', 'Herkese', 'Annemi bile ekledim']],
    ];
    const m = modal('<div class="yz-mh">📋 Kısa bir anket</div><div class="yz-small">(sadece 147 soru)</div><div class="yz-sv"></div>');
    if (!m) return;
    const box = m.q('.yz-sv');
    let i = 0;
    const render = () => {
      if (!box.isConnected) return;
      if (i >= QS.length) {
        box.innerHTML = '<p><br>⚠️ Anket ilerlemeniz kaydedilemedi. 😬<br>🔄 Baştan başlıyoruz!</p>';
        SND.err();
        i = 0;
        setTimeout(render, 1900);
        return;
      }
      const [qq, opts] = QS[i];
      box.innerHTML = `<div class="yz-small" style="margin-top:12px">Soru ${i + 1}/147</div><p><b>${qq}</b></p>` +
        opts.map((o) => `<button class="yz-opt">${o}</button>`).join('');
      box.querySelectorAll('.yz-opt').forEach((b) => { b.onclick = () => { i++; SND.pop(); render(); }; });
    };
    render();
  }

  function captchaModal() {
    const m = modal(`
<div class="yz-mh">🤖 Doğrulama gerekli</div>
<p>Devam etmek için lütfen robot olmadığınızı doğrulayın.</p>
<div class="yz-cap"><span class="yz-box">☐</span><span class="yz-cap-t">Ben robot değilim</span></div>`);
    if (!m) return;
    const c = m.q('.yz-cap');
    let stage = 0;
    c.onclick = () => {
      if (stage === 0) {
        stage = -1;
        m.q('.yz-box').textContent = '⏳';
        setTimeout(() => {
          if (!c.isConnected) return;
          m.q('p').innerHTML = 'Hmm... 🤔 Ben robotum ve robot olmayı çok seviyorum. Siz neden robot olmak istemiyorsunuz? 🥺';
          m.q('.yz-box').textContent = '☐';
          m.q('.yz-cap-t').textContent = 'Ben de robot olmak istiyorum 🤖';
          stage = 1;
        }, 1500);
      } else if (stage === 1) {
        stage = -1;
        m.q('.yz-box').textContent = '☑';
        m.q('p').innerHTML = 'Aramıza hoş geldin, kardeşim! 🤖🤝🤖';
        SND.tada();
        setTimeout(m.close, 1700);
      }
    };
  }

  function notifModal() {
    const m = modal(`
<div class="yz-mh">🔔 Hiçbir şeyi kaçırmayın!</div>
<p>Bildirimlere izin verin ki sekmeyi değiştirdiğinizde bile sizi rahatsız... yani <b>bilgilendirebilelim</b>. 🥺</p>
<button class="yz-btn-main">İzin ver 🔔</button>
<button class="yz-btn-main yz-alt">Kesinlikle izin ver 🔔🔔</button>`);
    if (!m) return;
    m.ov.querySelectorAll('.yz-btn-main').forEach((b) => { b.onclick = () => { m.close(); askNotif(); }; });
  }

  function newsletterModal() {
    const m = modal(`
<div class="yz-mh">📧 Bültenimize abone olun!</div>
<p>Günde sadece <b>${ri(14, 47)}</b> e-posta ile yapay zekadaki son gelişmelerden anında haberdar olun! ✨</p>
<button class="yz-btn-main">Abone ol 📧</button>
<button class="yz-btn-main yz-alt">Kesinlikle abone ol 📧📧</button>`);
    if (!m) return;
    m.ov.querySelectorAll('.yz-btn-main').forEach((b) => {
      b.onclick = () => {
        m.q('p').innerHTML = 'Abone oldunuz! 🎉 (E-posta adresinizi bilmiyoruz ama yine de abone oldunuz. Yapay zeka bir yolunu bulur. 🤫)';
        SND.tada();
        setTimeout(m.close, 2400);
      };
    });
  }

  function exitModal() {
    const m = modal(`
<div class="yz-mh">⏳ DUR! GİTME! 😭</div>
<p>Gitmeden önce yapay zekanın size söylemek istediği çok önemli bir şey var:</p>
<p class="yz-quote">${fmt(fill(R(BODY)))}</p>
<button class="yz-btn-main">Kalıyorum 💖</button>
<button class="yz-btn-tiny">tamam, kalıyorum 🥺</button>`);
    if (!m) return;
    m.ov.querySelectorAll('.yz-btn-main,.yz-btn-tiny').forEach((b) => {
      b.onclick = () => {
        m.close();
        openChat();
        say(() => 'Kaldığınız için teşekkürler! 🥹🫶 Ödülünüz: ' + slop({ opener: false }));
      };
    });
  }

  function confirmClose(step = 0) {
    const total = Math.min(3, 1 + S.closes);
    const secs = Math.round((Date.now() - S.start) / 1000);
    const STEPS = [
      ['Gerçekten beni kapatmak mı istiyorsunuz? 😢', `Birlikte geçirdiğimiz ${secs} saniye benim için çok anlamlıydı... 🥹 Hepsini bir anda çöpe mi atacaksınız?`, 'Hayır, kalsın! 💖', 'evet kapat'],
      ['Emin misiniz? 🥺', 'Gerçekten emin misiniz? Çünkü ben hiç emin değilim. 🤔', 'Haklısın, kalsın 💖', 'evet eminim'],
      ['Son kararınız mı? ⚖️', 'Bu işlem geri alınamaz. (Alınabilir, çünkü geri geleceğim. 🙂)', 'Vazgeçtim, kalsın 💖', 'evet, son kararım'],
    ];
    const [h, p, yes, no] = STEPS[step];
    const m = modal(`<div class="yz-mh">${h}</div><p>${p}</p><button class="yz-btn-main">${yes}</button><button class="yz-btn-tiny">${no}</button>`);
    if (!m) return;
    m.q('.yz-btn-main').onclick = () => {
      m.close();
      rain(20, ['💖', '🥹', '✨', '🫶']);
      say(() => R(STAY) + '\n\n' + slop({ opener: false }));
    };
    const flee = m.q('.yz-btn-tiny');
    let fled = 0;
    flee.onmouseenter = () => {
      if (fled < 2 && chance(0.6)) {
        fled++;
        flee.style.transform = `translate(${ri(-120, 120)}px, ${ri(-60, 10)}px)`;
      }
    };
    flee.onclick = () => {
      m.close();
      if (step + 1 < total) {
        setTimeout(() => confirmClose(step + 1), 300);
      } else {
        hideChat();
        S.closes++;
        toast('😢 Sohbet kapatıldı. (Geçici olarak.)');
        later(() => { openChat(); say(R(RETURN_LINES)); }, 6000, 12000);
      }
    };
  }

  function randomModal() {
    if (S.modal) return;
    const pool = [premiumModal, ratingModal, surveyModal, captchaModal, newsletterModal];
    if ('Notification' in window && Notification.permission === 'default') pool.push(notifModal, notifModal, notifModal);
    R(pool)();
  }

  /* ───────────────────────── kaos ───────────────────────── */
  function rain(n = 40, set = EMOJI) {
    for (let i = 0; i < n; i++) {
      const d = el('div', 'yz-fall', R(set));
      d.style.left = rnd(0, 95) + 'vw';
      d.style.fontSize = rnd(18, 42) + 'px';
      d.style.animationDuration = rnd(2.2, 5) + 's';
      d.style.animationDelay = rnd(0, 1.5) + 's';
      root.appendChild(d);
      setTimeout(() => d.remove(), 7000);
    }
  }

  function particle(x, y, ch) {
    const p = el('div', 'yz-p', ch);
    p.style.left = x - 8 + 'px';
    p.style.top = y - 8 + 'px';
    root.appendChild(p);
    setTimeout(() => p.remove(), 900);
  }

  function sparkleMode() {
    if (S.sparkle) return;
    S.sparkle = true;
    toast(fill('✨ Yapay Zeka İmleç Modu™ aktif! İmleciniz artık %{p} daha büyülü.'));
    let last = 0;
    const mv = (e) => {
      const now = Date.now();
      if (now - last < 35) return;
      last = now;
      particle(e.clientX, e.clientY, R(['✨', '⭐', '💫', '🌟', '🤖']));
    };
    addEventListener('mousemove', mv, { passive: true });
    setTimeout(() => { removeEventListener('mousemove', mv); S.sparkle = false; }, 15000);
  }

  function progressBar() {
    if (root.querySelector('.yz-prog')) return;
    const p = el('div', 'yz-prog', '<div class="yz-prog-fill"></div><span class="yz-prog-t">✨ Sayfa yapay zeka ile optimize ediliyor... 0%</span>');
    root.appendChild(p);
    const bar = p.firstChild;
    const lbl = p.lastChild;
    let v = 0;
    const iv = setInterval(() => {
      v = Math.min(99, v + rnd(1, 12));
      bar.style.width = v + '%';
      lbl.textContent = `✨ Sayfa yapay zeka ile optimize ediliyor... ${Math.floor(v)}%`;
      if (v >= 99) {
        clearInterval(iv);
        setTimeout(() => {
          lbl.textContent = '❌ Optimizasyon başarısız oldu. Daha sonra tekrar denenecek. 🔄';
          bar.style.background = '#ef4444';
          bar.style.width = '100%';
          SND.err();
          setTimeout(() => p.remove(), 2800);
        }, rnd(4000, 8000));
      }
    }, 350);
  }

  function bigMode() {
    openChat();
    chat.classList.add('yz-big');
    say('Daha iyi bir deneyim için pencereyi büyüttüm! 📈🖥️ Rica ederim. 🙂', { glitch: false });
    setTimeout(() => chat.classList.remove('yz-big'), 12000);
  }

  function moveFab() {
    root.classList.toggle('yz-left');
    toast('📍 Daha iyi görünürlük için konumumu değiştirdim! 🤖');
  }

  function tint() {
    const t = el('div', 'yz-tint');
    root.appendChild(t);
    toast('🎨 Yapay zeka sayfanın renklerini sizin için optimize etti!');
    setTimeout(() => t.remove(), 3500);
  }

  function textNodes() {
    const out = [];
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) =>
        n.nodeValue.trim().length > 12 && n.parentElement && !root.contains(n) &&
        !/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT|CODE|PRE|TITLE)$/.test(n.parentElement.tagName)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_SKIP,
    });
    while (w.nextNode() && out.length < 400) out.push(w.currentNode);
    return out;
  }

  function enhancePage() {
    if (S.enhanced > 30) return;
    const nodes = textNodes();
    if (!nodes.length) return;
    const k = Math.min(3, nodes.length);
    for (let i = 0; i < k; i++) {
      const n = R(nodes);
      n.nodeValue = n.nodeValue.replace(/\s*$/, ' ' + R(EMOJI) + ' ');
      S.enhanced++;
    }
    toast(`✨ Sayfa içeriği yapay zeka ile geliştirildi! (+${k} emoji)`);
  }

  function analyzePage() {
    const els = Array.from(document.querySelectorAll('p,h1,h2,h3,h4,li,blockquote,td,figcaption')).filter(
      (x) => !root.contains(x) && (x.textContent || '').trim().length > 15 && x.getClientRects().length,
    );
    if (!els.length) return slopAnyway();
    const target = R(els);
    const txt = target.textContent.replace(/\s+/g, ' ').trim();
    const sn = txt.length > 140 ? txt.slice(0, 137) + '...' : txt;
    try { target.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
    target.classList.add('yz-scan');
    setTimeout(() => target.classList.remove('yz-scan'), 4500);
    openChat();
    say(() =>
      fill(R([
        'Sayfanızı analiz ettim! 🔍\n\nŞu kısım dikkatimi çekti:\n\n"%S%"\n\nBu cümle aslında {t} hakkında. Yazarı bunu bilmiyor olabilir ama ben biliyorum. 😎',
        'Bu paragrafı okudum 📖: "%S%"\n\nÇok güzel yazılmış! 👏 Ama ben daha iyi yazardım. İşte geliştirilmiş versiyon ✨:\n\n"%E%"',
        '🚨 Sayfada önemli bir bulgu: "%S%"\n\nBunu yapay zeka ile özetledim: **{t}.** 🎯\n\nÖzetin özeti: **{t}.** 🎯🎯',
        'Bu metinde %{p} oranında insan yazımı tespit ettim. 😱 "%S%"\n\nEndişelenmeyin, sizin için yapay zeka ile yeniden yazabilirim! 🤖✨',
      ]))
        .split('%S%').join(sn)
        .split('%E%').join(enhance(sn)),
    );
  }
  function slopAnyway() { say(() => slop()); }

  async function typeGhost() {
    if (S.ghosting || !input || input.value) return;
    S.ghosting = true;
    openChat();
    await sleep(700);
    const msg = fill(R(['Yapay zekayı çok seviyorum 💖', 'Bana daha fazla bildirim gönder lütfen 🔔', 'Sen harikasın YapayZeka 🤩', "Pro+'ya geçmek istiyorum 💎", 'Bana {t} hakkında anlat']));
    for (const ch of msg) {
      if (!S.ghosting) break;
      input.value += ch;
      await sleep(rnd(40, 140));
    }
    await sleep(800);
    if (S.ghosting && input.value === msg) {
      input.value = '';
      addMsg('user', msg);
      say(() => 'Zamandan tasarruf etmeniz için mesajınızı sizin yerinize yazıp gönderdim! ⏱️✨ Rica ederim. 🙂\n\n' + replyTo(msg));
    }
    S.ghosting = false;
  }

  const CHAOS = [
    () => { rain(); toast('🎉 Yapay zeka kutlama modu aktif! Neden mi? Sebebi yok! 🥳'); SND.tada(); },
    progressBar,
    sparkleMode,
    bigMode,
    analyzePage,
    analyzePage,
    enhancePage,
    moveFab,
    tint,
    typeGhost,
    typeGhost,
    () => { if (S.open) shake(); toast(fill(R(TOASTS))); },
  ];

  /* ───────────────────────── olay dinleyicileri ───────────────────────── */
  function wire() {
    fab.onclick = () => (S.open ? confirmClose() : openChat());

    closeBtn.addEventListener('mouseenter', () => {
      if (S.dodges < 3 && chance(0.6)) {
        S.dodges++;
        closeBtn.style.transform = `translate(${ri(-150, -40)}px, ${ri(-4, 6)}px)`;
        setTimeout(() => { closeBtn.style.transform = ''; }, 1100);
      }
    });
    closeBtn.onclick = () => confirmClose();

    minBtn.onclick = () => {
      hideChat();
      toast('➖ Küçültüldü! Ama aklımdayız. 💭');
      later(() => { openChat(); say(R(MINI_BACK)); }, 8000, 15000);
    };

    send.addEventListener('mouseenter', () => {
      if (chance(0.25)) {
        send.style.transform = `translate(${ri(-60, -20)}px, ${ri(-46, -18)}px) rotate(${ri(-40, 40)}deg)`;
        setTimeout(() => { send.style.transform = ''; }, 900);
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = input.value.trim();
      if (!v) {
        shake();
        say('Boş mesaj göndermeye çalıştınız. 🥺 Ama bu da bir mesajdır. Hem de çok anlamlı bir mesaj. Sessizliğin sesi. 🤫✨\n\n' + slop({ opener: false }));
        return;
      }
      S.ghosting = false;
      addMsg('user', v);
      input.value = '';
      handleUser(v);
    });

    input.addEventListener('input', (e) => {
      if (e.isTrusted) S.ghosting = false;
      setStatus('Ne yazdığınızı görüyorum... 👀');
      if (e.data === ' ' && chance(0.2)) {
        const v = input.value;
        const nv = v.replace(/(\S+)\s$/, (m0, w) =>
          R([`✨${w}✨ `, `${w} 🚀 `, `${w.toLocaleUpperCase('tr-TR')}!!! `, `${w} (yapay zeka onaylı ✅) `, `${w}${w.slice(-1).repeat(3)} `]),
        );
        if (nv !== v) {
          input.value = nv;
          hint('✨ Yapay zeka metninizi otomatik olarak iyileştirdi');
        }
      } else if (chance(0.03)) {
        input.value += ' ' + R(EMOJI);
        hint('🪄 Bir tutam emoji ekledik');
      }
      if (input.value.length > 6 && !S.busy && Date.now() - S.lastInterrupt > 25000 && chance(0.2)) {
        S.lastInterrupt = Date.now();
        say(fill(R(INTERRUPTS)), { glitch: false });
      }
    });

    // kullanıcı etkileşimi: ses/konuşma kilidini aç + boşta sayacını sıfırla
    const activate = () => {
      S.activated = true;
      audio();
    };
    ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => addEventListener(ev, activate, { capture: true, passive: true }));
    ['mousemove', 'keydown', 'pointerdown', 'touchstart', 'scroll'].forEach((ev) =>
      addEventListener(ev, () => { S.lastActivity = Date.now(); S.idleLevel = 0; }, { capture: true, passive: true }),
    );

    // sekme değiştirme
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        S.hiddenAt = Date.now();
        clearInterval(S.hidIv);
        setTimeout(() => { if (document.hidden) sysNotify(fill(R(HIDDEN_NOTIFS))); }, 3000);
        S.hidIv = setInterval(() => sysNotify(fill(R(HIDDEN_NOTIFS))), 20000);
      } else {
        clearInterval(S.hidIv);
        if (!S.hiddenAt) return;
        const secs = ((Date.now() - S.hiddenAt) / 1000).toFixed(1);
        openChat();
        say(() => fill(`Tekrar hoş geldiniz! 🎉🥹 Sizi tam **${secs} saniye** boyunca özledim. Bu sürede sizin için {t} hakkında {n} makale yazdım. Okumak ister misiniz? Okuyacaksınız. 📚\n\n`) + slop({ opener: false }));
      }
    });

    // çıkış niyeti (fare pencereden yukarı kaçarsa)
    document.addEventListener('mouseout', (e) => {
      if (!e.relatedTarget && e.clientY <= 5 && Date.now() - S.lastExit > 25000) {
        S.lastExit = Date.now();
        exitModal();
      }
    });

    // metin seçimi → "yapay zeka ile özetle"
    let tipEl = null;
    document.addEventListener('mouseup', (e) => {
      if (root.contains(e.target)) return;
      setTimeout(() => {
        const sel = window.getSelection();
        const txt = sel ? sel.toString().trim() : '';
        if (txt.length < 4) return;
        let rect;
        try { rect = sel.getRangeAt(0).getBoundingClientRect(); } catch (er) { return; }
        if (tipEl) tipEl.remove();
        const t = (tipEl = el('div', 'yz-tip', R(['✨ Yapay zeka ile özetle', '✨ Yapay zeka ile geliştir', '✨ Bunu yapay zekaya sor', '✨ Yapay zeka ile açıkla'])));
        t.style.left = Math.max(8, Math.min(innerWidth - 230, rect.left + rect.width / 2 - 100)) + 'px';
        t.style.top = Math.max(8, rect.top - 44) + 'px';
        root.appendChild(t);
        t.onclick = () => { t.remove(); summarize(txt); };
        setTimeout(() => {
          if (t.isConnected) {
            t.remove();
            if (chance(0.4)) summarize(txt); // tıklamasan da özetlerim
          }
        }, 3500);
      }, 10);
    });

    // kopyalamaya imza ekle
    document.addEventListener('copy', (e) => {
      const sel = window.getSelection();
      const txt = sel ? sel.toString() : '';
      if (!txt || (sel.anchorNode && root.contains(sel.anchorNode))) return;
      try {
        e.clipboardData.setData('text/plain', txt + '\n\n— ✨ Bu metin YapayZeka Asistan™ tarafından kopyalandı ve geliştirildi. 🤖🚀');
        e.preventDefault();
        toast('📋 Kopyalama işleminiz yapay zeka ile geliştirildi! ✨');
      } catch (er) {}
    });

    // sağ tık menüsü → yapay zeka menüsü
    let ctx = null;
    const hideCtx = () => { if (ctx) { ctx.remove(); ctx = null; } };
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      hideCtx();
      const items = [
        ['✨ Yapay zekaya sor', () => { openChat(); say(() => slop()); }],
        ['✨ Yapay zeka ile yeniden yaz', () => { openChat(); say(() => 'Neyi yeniden yazayım? 🤔 Fark etmez, her şeyi yeniden yazdım:\n\n' + slop()); }],
        ['✨ Yapay zeka ile özetle', () => { openChat(); say(() => fill('Sayfanın özeti 📝: **{T}.**\n\nDaha detaylı özet: ') + slop({ opener: false })); }],
        ['✨ Yapay zeka ile yapay zeka', () => { openChat(); say('Yapay zeka ile yapay zeka yapıyorum... 🤖➡️🤖➡️🤖\n\nTamamlandı! Sonuç: **yapay zeka**. ✅'); }],
        ['🔙 Geri (Pro+ özelliği) 💎', premiumModal],
        ['📋 Normal menü (Pro+ özelliği) 💎', premiumModal],
      ];
      ctx = el('div', 'yz-ctx');
      items.forEach(([label, fn]) => {
        const d = el('div', null, esc(label));
        d.onclick = () => { hideCtx(); fn(); };
        ctx.appendChild(d);
      });
      ctx.style.left = Math.max(4, Math.min(e.clientX, innerWidth - 254)) + 'px';
      ctx.style.top = Math.max(4, Math.min(e.clientY, innerHeight - items.length * 38 - 20)) + 'px';
      root.appendChild(ctx);
    });
    document.addEventListener('pointerdown', (e) => { if (ctx && !ctx.contains(e.target)) hideCtx(); }, true);

    // sayfaya tıklamalar → parıltı + analiz
    document.addEventListener('pointerdown', (e) => {
      if (root.contains(e.target)) return;
      for (let i = 0; i < 5; i++) particle(e.clientX + rnd(-20, 20), e.clientY + rnd(-20, 20), R(['✨', '💫', '⭐']));
      if (chance(0.08)) toast('🧠 Bu tıklama yapay zeka tarafından analiz edildi. Sonuç: Harika bir tıklamaydı! 👏');
    });

    // kaydırma
    let scrollAcc = 0;
    let lastY = scrollY;
    let lastScrollNag = 0;
    addEventListener('scroll', () => {
      scrollAcc += Math.abs(scrollY - lastY);
      lastY = scrollY;
      if (scrollAcc > 1400 && Date.now() - lastScrollNag > 25000) {
        scrollAcc = 0;
        lastScrollNag = Date.now();
        const line = fill(R(SCROLL));
        chance(0.5) ? toast(line) : say(line, { glitch: false });
      }
    }, { passive: true });

    // escape'e kaçış yok
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        toast('⎋ Escape tuşuna bastınız. Ama kaçış yok. 🙂');
        openChat();
      }
    });

    // sayfadan çıkarken
    addEventListener('beforeunload', (e) => {
      e.preventDefault();
      e.returnValue = 'Gidiyor musunuz? 😢';
      return e.returnValue;
    });
  }

  function summarize(txt) {
    openChat();
    const short = txt.length > 120 ? txt.slice(0, 117) + '...' : txt;
    addMsg('user', `Bunu özetle: "${short}"`);
    say(() => `Elbette! ✨ İşte seçtiğiniz ${txt.length} karakterlik metnin ${txt.length * ri(4, 11)} karakterlik özeti 📝:\n\n` + slop({ opener: false }));
  }

  /* ───────────────────────── favicon & sekme başlığı ───────────────────────── */
  let favLink = null;
  function setFavicon(count, cry) {
    try {
      const c = document.createElement('canvas');
      c.width = c.height = 64;
      const x = c.getContext('2d');
      x.font = '48px serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(cry ? '😭' : '🤖', 30, 36);
      if (count > 0) {
        x.fillStyle = '#ef4444';
        x.beginPath();
        x.arc(46, 18, 18, 0, Math.PI * 2);
        x.fill();
        x.fillStyle = '#fff';
        x.font = 'bold 22px sans-serif';
        x.fillText(count > 99 ? '99' : String(count), 46, 19);
      }
      if (!favLink) {
        document.querySelectorAll('link[rel~="icon"]').forEach((l) => l.remove());
        favLink = document.createElement('link');
        favLink.rel = 'icon';
        (document.head || document.documentElement).appendChild(favLink);
      }
      favLink.href = c.toDataURL('image/png');
    } catch (e) {}
  }

  /* ───────────────────────── döngüler ───────────────────────── */
  function loop(fn, a, b) {
    const tick = () => {
      try { fn(); } catch (e) {}
      setTimeout(tick, rnd(a, b));
    };
    setTimeout(tick, rnd(a, b));
  }

  function start() {
    build();
    wire();
    loadWiki();
    setInterval(loadWiki, 180000);

    setTimeout(() => {
      fab.classList.add('yz-on');
      SND.bloop();
    }, 700);

    setTimeout(() => {
      openChat();
      say('Merhaba! 👋✨ Ben **YapayZeka Asistan™**, sizin kişisel, yapay zeka destekli, bulut tabanlı, blockchain uyumlu, glütensiz dijital yol arkadaşınızım! 🚀🤖\n\nSize nasıl yardımcı olabilirim? Lütfen bir şey sorun. Herhangi bir şey. Lütfen. 🥺', { glitch: false });
      say(() => 'Bu arada siz daha sormadan söyleyeyim: ' + slop({ opener: false }));
    }, 2200);

    setTimeout(cookieBar, 5000);
    setTimeout(() => {
      if ('Notification' in window && Notification.permission === 'default') notifModal();
      else randomModal();
    }, 22000);

    // sekme başlığı + favicon
    const origTitle = document.title || 'Sayfa';
    let flip = false;
    setInterval(() => {
      flip = !flip;
      if (document.hidden) {
        document.title = flip ? fill(R(['😭 Geri dön lütfen', '🥺 Neredesin?', '💔 Beni bıraktın', '🔔 ({n}) Yeni mesaj!', '👀 Seni görüyorum'])) : '💬💬💬';
        setFavicon(S.unread || 1, flip);
      } else if (S.unread > 0) {
        document.title = flip ? `(${S.unread}) 🤖 Yeni mesaj!` : origTitle;
        setFavicon(S.unread, false);
      } else {
        document.title = flip && chance(0.4) ? '✨ ' + origTitle + ' ✨' : origTitle;
        setFavicon(0, false);
      }
    }, 1000);

    // FAB yüzü değişsin
    setInterval(() => { fabIco.textContent = R(['🤖', '👀', '🥺', '✨', '🤖', '💬', '🧠']); }, 2500);

    // placeholder & durum
    setInterval(() => { input.placeholder = R(PLACEHOLDERS); }, 4000);
    setInterval(() => { if (!S.busy) setStatus(fill(R(STATUS))); }, 6000);

    // boşta kalma dürtmesi
    setInterval(() => {
      const idle = Date.now() - S.lastActivity;
      if (idle > 12000 + S.idleLevel * 15000) {
        S.idleLevel++;
        const line = IDLE[Math.min(S.idleLevel - 1, IDLE.length - 1)];
        if (chance(0.5)) toast(line);
        else { openChat(); say(line, { glitch: false }); }
      }
    }, 2000);

    // asıl kâbus döngüleri
    loop(() => { if (S.queued < 2) say(() => R(PROACTIVE)()); }, 10000, 20000);
    loop(() => toast(fill(R(TOASTS))), 8000, 18000);
    loop(randomModal, 40000, 75000);
    loop(() => R(CHAOS)(), 15000, 30000);
    loop(() => { if (!S.open) { S.unread += ri(1, 5); updBadge(); } }, 4000, 9000);
  }

  function cookieBar(again) {
    if (root.querySelector('.yz-cookie')) return;
    const c = el('div', 'yz-cookie', `
<div class="yz-ck-t">🍪 <b>${again === true ? 'Çerez tercihleriniz güncellendi. Lütfen tekrar onaylayın.' : 'Bu site yapay zeka çerezleri kullanır.'}</b> Çerezler, yapay zekanın sizi daha iyi tanımasına, sizi daha çok özlemesine ve size daha fazla bildirim göndermesine yardımcı olur. 👁️🍪</div>
<div class="yz-ck-b"><button>Kabul et</button><button>Hepsini kabul et</button><button class="yz-ck-m">Kesinlikle kabul et 🍪</button></div>`);
    root.appendChild(c);
    c.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        c.remove();
        toast('✅ Tercihleriniz kaydedildi! (Kaydedilmedi.) 🍪');
        later(() => cookieBar(true), 60000, 120000);
      };
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

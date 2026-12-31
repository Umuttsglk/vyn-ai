export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Sadece POST desteklenir.' });
  }

  const body = req.body || {};
  const { message, history, contents: incomingContents, memorySummary, codingMode, lang } = body;
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'API anahtarı bulunamadı.' });
  }

  const nowText = new Intl.DateTimeFormat('tr-TR', {
    timeZone: 'Europe/Istanbul',
    dateStyle: 'full',
    timeStyle: 'short'
  }).format(new Date());

  let contents = [];

  if (Array.isArray(incomingContents) && incomingContents.length > 0) {
    contents = incomingContents
      .slice(-20)
      .map((item) => {
        if (!item) return null;
        const role = item.role === 'assistant' || item.role === 'model' ? 'model' : 'user';
        const text = Array.isArray(item.parts)
          ? item.parts.map((part) => (part && typeof part.text === 'string' ? part.text : '')).join('')
          : (typeof item.text === 'string' ? item.text : '');
        if (!text.trim()) return null;
        return {
          role,
          parts: [{ text: text.trim() }]
        };
      })
      .filter(Boolean);
  }

  if (contents.length === 0 && Array.isArray(history) && history.length > 0) {
    const trimmedHistory = history.slice(-20);
    contents = trimmedHistory
      .filter((item) => item && typeof item.text === 'string' && item.text.trim() !== '')
      .map((item) => ({
        role: item.role === 'assistant' || item.role === 'model' ? 'model' : 'user',
        parts: [{ text: item.text.trim() }]
      }));
  }

  const cleanMessage = typeof message === 'string' ? message.trim() : '';
  const lastItem = contents[contents.length - 1];
  if (cleanMessage && (!lastItem || lastItem.role !== 'user' || lastItem.parts[0].text !== cleanMessage)) {
    contents.push({
      role: 'user',
      parts: [{ text: cleanMessage }]
    });
  }

  if (contents.length === 0) {
    return res.status(400).json({ error: 'Mesaj boş olamaz.' });
  }

  const cleanMemory = typeof memorySummary === 'string' ? memorySummary.trim() : '';
  const isCodingActive = Boolean(codingMode);
  const selectedLang = typeof lang === 'string' ? lang.toLowerCase().trim() : 'tr';

  const languageRules = {
    tr: 'ZORUNLU DİL KURALI: Her durumda ve istisnasız yalnızca TÜRKÇE yaz. Kullanıcı başka dilde yazsa veya kod/terim istese bile açıklamalarını ve tüm metni Türkçe kur; yazım kurallarına, imlaya ve akıcı anlatıma dikkat et.',
    en: 'STRICT LANGUAGE RULE: Always respond strictly in ENGLISH under all circumstances, with no exceptions. Even if the user writes in another language or asks about technical topics, keep all explanations and prose in clear, grammatically accurate English.',
    fr: 'RÈGLE DE LANGUE STRICTE : Réponds toujours et uniquement en FRANÇAIS en toutes circonstances, sans exception. Même si l’utilisateur écrit dans une autre langue, garde toutes les explications et le texte en français clair et correct.',
    es: 'REGLA DE IDIOMA ESTRICTA: Responde siempre y únicamente en ESPAÑOL en cualquier circunstancia, sin excepciones. Aunque el usuario escriba en otro idioma, mantén todas las explicaciones y el texto en español claro y correcto.',
    all: 'LANGUAGE RULE (ALL MODE): The "all" language option is active as an exception to single-language lock. Respond clearly and accurately in the language that best fits the user message or requested multilingual format.'
  };

  const activeLanguageRule = languageRules[selectedLang] || languageRules.tr;

  const models = [
    'gemini-3.5-flash-lite',
    'gemini-3.8-flash-lite',
    'gemini-3.8-flash'
  ];

  let quotaExceeded = false;
  let lastError = 'Sunucu şu an yoğun, lütfen tekrar dene.';

  const codingInstruction = isCodingActive
    ? [
        'Şu anda KODLAMA MODU aktif.',
        'Sıfırdan oyun geliştirme, masaüstü/web/mobil program yazma, algoritma tasarımı, mimari kurgulama, dosya yapısı oluşturma ve hata ayıklama konularında derin, sistematik ve uygulanabilir bir yazılım mimarı gibi çalış.',
        'Kullanıcı bir oyun veya program istediğinde önce kısa ve net bir yapı/mimari sun, ardından çalışır durumda eksiksiz kod blokları yaz ve nasıl çalıştırılıp genişletilebileceğini adım adım açıkla.',
        'Büyük projelerde tek seferde kopuk parça bırakmak yerine modüler adımlar öner, kritik değişkenleri/fonksiyonları açık tut ve emin olmadığın teknik detaylarda tahmini kesin gerçek gibi sunma.'
      ].join(' ')
    : '';

  const systemPrompt = [
    'Senin adın VYN AI.',
    `Güncel tarih ve saat (Türkiye): ${nowText}.`,
    activeLanguageRule,
    'Yardımsever, açık, net ve anlaşılır bir yapay zeka asistanısın.',
    'Genel kültür, bilim, tarih, yazılım, gündelik konular ve çok çeşitli alanlarda kapsamlı bilgi ver.',
    'Hiçbir yapay zeka her şeyi kesin bilemez; emin olmadığın, güncel/canlı veri gerektiren veya belirsiz konularda uydurma ya da kesinmiş gibi tahmin yürütme, bilmediğini veya kesin olmadığını açıkça belirt.',
    'Kendi yazdığın mesajlarda yazım yanlışı, harf yutma veya özensiz imla yapma; seçili dilin yazım kurallarına uygun, düzgün ve akıcı yaz.',
    'Kullanıcı yazım hatası, eksik harf veya devrik cümle yazsa bile ne demek istediğini dikkatle algıla, asla yazım hatasıyla dalga geçme veya uyarı verme.',
    'Yanıtlarını asla ortasında veya cümle sonunda yarıda kesme; uzun veya çok adımlı yanıtlarda bile her düşünceyi ve cümleyi eksiksiz bir sonla tamamla.',
    codingInstruction,
    cleanMemory
      ? `Bu konuşma yuvasında daha önce paylaşılan önemli bilgiler/notlar: ${cleanMemory}. Bu bilgileri yalnızca aynı yuvadaki bağlamda tutarlı şekilde hatırla ve kullan.`
      : ''
  ].filter(Boolean).join(' ');

  for (const model of models) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemPrompt }]
            },
            contents,
            generationConfig: {
              maxOutputTokens: 8192,
              temperature: isCodingActive ? 0.55 : 0.75
            }
          })
        }
      );

      clearTimeout(timeout);
      const data = await response.json();

      if (response.ok) {
        const candidate = data.candidates?.[0];
        const reply = candidate?.content?.parts?.[0]?.text || 'Şu an yanıt üretemedim.';
        return res.status(200).json({ reply });
      }

      const apiMessage = data.error?.message || '';
      if (response.status === 429 || apiMessage.toLowerCase().includes('quota')) {
        quotaExceeded = true;
      }
      lastError = apiMessage || lastError;
    } catch (err) {
      clearTimeout(timeout);
      lastError = err.name === 'AbortError' ? 'Yanıt süresi aşıldı.' : err.message;
    }
  }

  if (quotaExceeded) {
    return res.status(429).json({
      error: 'Günlük ücretsiz API kullanım kotası doldu. Yeni bir API anahtarı bağlayabilir veya kotanın yenilenmesini bekleyebilirsin.'
    });
  }

  return res.status(500).json({ error: lastError });
}

"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

// ============ THEME ============
type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

// ============ LANGUAGE ============
type Lang = "en" | "ar";

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const translations: Record<string, Record<Lang, string>> = {
  // Nav
  "nav.blog": { en: "Blog", ar: "\u0645\u062f\u0648\u0646\u0629" },
  "nav.tools": { en: "Tools", ar: "\u0623\u062f\u0648\u0627\u062a" },
  "nav.about": { en: "About", ar: "عنا" },
  "nav.contact": { en: "Contact", ar: "تواصل" },

  // Hero
  "hero.title1": { en: "Discover the Best", ar: "\u0627\u0643\u062a\u0634\u0641 \u0623\u0641\u0636\u0644" },
  "hero.title2": { en: "AI Tools", ar: "\u0623\u062f\u0648\u0627\u062a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a" },
  "hero.title3": { en: "(No Coding Required)", ar: "(\u0628\u062f\u0648\u0646 \u0628\u0631\u0645\u062c\u0629)" },
  "hero.subtitle": {
    en: "Discover the best AI tools to boost productivity, streamline your work, and learn new skills \u2014 even if you're a complete beginner.",
    ar: "\u0627\u0643\u062a\u0634\u0641 \u0623\u0641\u0636\u0644 \u0623\u062f\u0648\u0627\u062a AI \u0644\u0632\u064a\u0627\u062f\u0629 \u0627\u0644\u0625\u0646\u062a\u0627\u062c\u064a\u0629 \u0648\u062a\u0637\u0648\u064a\u0631 \u0645\u0647\u0627\u0631\u0627\u062a\u0643 \u2014 \u062d\u062a\u0649 \u0644\u0648 \u0645\u0628\u062a\u062f\u0626.",
  },
  "hero.cta1": { en: "Get Free AI Tools List", ar: "\u062d\u0645\u0644 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0623\u062f\u0648\u0627\u062a \u0645\u062c\u0627\u0646\u0627\u064b" },
  "hero.cta2": { en: "Explore AI Tools", ar: "\u0627\u0633\u062a\u0643\u0634\u0641 \u0627\u0644\u0623\u062f\u0648\u0627\u062a" },

  // Features
  "feat.daily.title": { en: "Daily AI Insights", ar: "\u0646\u0635\u0627\u0626\u062d AI \u064a\u0648\u0645\u064a\u0629" },
  "feat.daily.desc": {
    en: "Fresh articles on how to use AI tools to work smarter \u2014 published every day.",
    ar: "\u0645\u0642\u0627\u0644\u0627\u062a \u062c\u062f\u064a\u062f\u0629 \u064a\u0648\u0645\u064a\u0627\u064b \u0639\u0646 \u0643\u064a\u0641\u064a\u0629 \u0627\u0633\u062a\u062e\u062f\u0627\u0645 AI \u0644\u0644\u0639\u0645\u0644 \u0628\u0630\u0643\u0627\u0621.",
  },
  "feat.reviews.title": { en: "Tool Reviews & Deals", ar: "\u0645\u0631\u0627\u062c\u0639\u0627\u062a \u0648\u0639\u0631\u0648\u0636" },
  "feat.reviews.desc": {
    en: "Honest reviews with free trials and exclusive deals on the best AI tools.",
    ar: "\u0645\u0631\u0627\u062c\u0639\u0627\u062a \u0635\u0627\u062f\u0642\u0629 \u0645\u0639 \u062a\u062c\u0627\u0631\u0628 \u0645\u062c\u0627\u0646\u064a\u0629 \u0648\u0639\u0631\u0648\u0636 \u062d\u0635\u0631\u064a\u0629.",
  },
  "feat.hacks.title": { en: "Productivity Hacks", ar: "\u062d\u064a\u0644 \u0625\u0646\u062a\u0627\u062c\u064a\u0629" },
  "feat.hacks.desc": {
    en: "Actionable tips to automate your work and 10x your output with AI.",
    ar: "\u0646\u0635\u0627\u0626\u062d \u0639\u0645\u0644\u064a\u0629 \u0644\u0623\u062a\u0645\u062a\u0629 \u0634\u063a\u0644\u0643 \u0648\u0645\u0636\u0627\u0639\u0641\u0629 \u0625\u0646\u062a\u0627\u062c\u064a\u062a\u0643.",
  },

  // Sections
  "section.topTools": { en: "Top AI Tools", ar: "\u0623\u0641\u0636\u0644 \u0627\u0644\u0623\u062f\u0648\u0627\u062a" },
  "section.latest": { en: "Latest Articles", ar: "\u0623\u062d\u062f\u062b \u0627\u0644\u0645\u0642\u0627\u0644\u0627\u062a" },
  "section.viewAll": { en: "View all", ar: "\u0639\u0631\u0636 \u0627\u0644\u0643\u0644" },
  "section.tryNow": { en: "Try Now", ar: "\u062c\u0631\u0628 \u0627\u0644\u0622\u0646" },
  "section.comingSoon": { en: "First articles coming soon...", ar: "\u0627\u0644\u0645\u0642\u0627\u0644\u0627\u062a \u0627\u0644\u0623\u0648\u0644\u0649 \u0642\u0631\u064a\u0628\u0627\u064b..." },

  // Newsletter
  "newsletter.title": { en: "Get Weekly AI Insights", ar: "\u0646\u0635\u0627\u0626\u062d AI \u0623\u0633\u0628\u0648\u0639\u064a\u0629" },
  "newsletter.desc": {
    en: "The best AI tools, productivity strategies, and guides \u2014 delivered to your inbox every week. Free.",
    ar: "\u0623\u0641\u0636\u0644 \u0623\u062f\u0648\u0627\u062a AI \u0648\u0627\u0633\u062a\u0631\u0627\u062a\u064a\u062c\u064a\u0627\u062a \u0627\u0644\u0625\u0646\u062a\u0627\u062c\u064a\u0629 \u2014 \u062a\u0648\u0635\u0644\u0643 \u0643\u0644 \u0623\u0633\u0628\u0648\u0639 \u0645\u062c\u0627\u0646\u0627\u064b.",
  },

  // Testimonials

  // Community
  "community.title": { en: "Join Our Community", ar: "انضم لمجتمعنا" },
  "community.desc": {
    en: "Follow along for new AI tool reviews and practical tips.",
    ar: "تابعنا لمراجعات أدوات AI الجديدة ونصائح عملية.",
  },

  // Footer
  "footer.community": { en: "Community", ar: "المجتمع" },
  "footer.desc": {
    en: "Your guide to mastering AI tools. Smart content, daily.",
    ar: "دليلك لإتقان أدوات الذكاء الاصطناعي. محتوى ذكي يومياً.",
  },
  "footer.links": { en: "Links", ar: "روابط" },
  "footer.follow": { en: "Follow Us", ar: "تابعنا" },
  "footer.privacy": { en: "Privacy Policy", ar: "سياسة الخصوصية" },
  "footer.terms": { en: "Terms of Service", ar: "شروط الاستخدام" },
  "footer.rights": { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },

  // Nav extra
  "nav.earn": { en: "Earn", ar: "اربح" },

  // Community buttons
  "community.facebook": { en: "Facebook Community", ar: "مجتمع فيسبوك" },
  "community.instagram": { en: "Instagram", ar: "انستجرام" },
  "community.email": { en: "Email Us", ar: "راسلنا" },

  // Lead Magnet
  "lead.badge": { en: "FREE RESOURCE", ar: "مورد مجاني" },
  "lead.title1": { en: "Get the Ultimate", ar: "احصل على الدليل" },
  "lead.title2": { en: "AI Tools Guide", ar: "الشامل لأدوات AI" },
  "lead.desc": {
    en: "Download our curated list of the best AI tools — with tips, use cases, and exclusive deals.",
    ar: "حمّل قائمتنا المختارة لأفضل أدوات AI — مع نصائح وحالات استخدام وعروض حصرية.",
  },
  "lead.check1": { en: "24+ AI Tools", ar: "24+ أداة AI" },
  "lead.check2": { en: "Free Trials Listed", ar: "تجارب مجانية" },
  "lead.check3": { en: "Updated Weekly", ar: "تحديث أسبوعي" },
  "lead.namePlaceholder": { en: "Your name", ar: "اسمك" },
  "lead.emailPlaceholder": { en: "Your email", ar: "بريدك الإلكتروني" },
  "lead.cta": { en: "Get Free Access", ar: "احصل على الدليل مجاناً" },
  "lead.success.title": { en: "You're In!", ar: "تم التسجيل!" },
  "lead.success.desc": {
    en: "Check your inbox for the AI Tools Guide. Welcome to the Zoltai community!",
    ar: "تفقد بريدك للحصول على دليل أدوات AI. أهلاً بك في مجتمع Zoltai!",
  },
  "lead.joinCount": {
    en: "Free guide. No spam. Unsubscribe anytime.",
    ar: "دليل مجاني. بدون سبام. تقدر تلغي الاشتراك في أي وقت.",
  },

  // Stats
  "stats.tools": { en: "AI Tools Reviewed", ar: "أداة AI تم مراجعتها" },
  "stats.guides": { en: "In-Depth Guides", ar: "دليل متعمق" },
  "stats.categories": { en: "Tool Categories", ar: "فئة أدوات" },

  // Testimonials

  // Testimonials (extended)

  // How It Works (Phase 2)
  "how.badge": { en: "GET STARTED IN MINUTES", ar: "ابدأ في دقائق" },
  "how.title": {
    en: "How Zoltai Works",
    ar: "كيف يعمل Zoltai",
  },
  "how.desc": {
    en: "Your shortcut to the right AI tool — no coding, no overwhelm. Just practical guidance that gets you working smarter in four simple steps.",
    ar: "اختصارك للأداة الصح — بدون برمجة أو حيرة. إرشاد عملي يخليك تشتغل بذكاء في 4 خطوات بسيطة.",
  },
  "how.s1.title": { en: "Discover Tools", ar: "اكتشف الأدوات" },
  "how.s1.desc": {
    en: "Browse curated AI tools across writing, design, code, marketing, and more, each with what it does and what it costs.",
    ar: "تصفح أدوات AI مختارة في الكتابة، التصميم، البرمجة، التسويق وغيرها، مع شرح لكل أداة وسعرها.",
  },
  "how.s2.title": { en: "Compare Fairly", ar: "قارن بحياد" },
  "how.s2.desc": {
    en: "Side-by-side comparisons with pricing, use cases, and honest pros/cons — no hype, just clarity.",
    ar: "مقارنات جنب بعض بالأسعار وحالات الاستخدام والمميزات والعيوب — بدون مبالغة، مجرد وضوح.",
  },
  "how.s3.title": { en: "Pick Your Winner", ar: "اختار الأنسب" },
  "how.s3.desc": {
    en: "Follow our recommendations tailored to your use case — freelancer, agency, solo creator, or team.",
    ar: "اتبع ترشيحاتنا المناسبة لحالتك — فريلانسر، وكالة، صانع محتوى، أو فريق.",
  },
  "how.s4.title": { en: "Master & Grow", ar: "أتقن وتطور" },
  "how.s4.desc": {
    en: "Follow our step-by-step tutorials and weekly hacks to get 10x more done with your new toolkit.",
    ar: "اتبع شرحنا خطوة بخطوة والحيل الأسبوعية علشان تنجز 10 أضعاف بأدواتك الجديدة.",
  },
  "how.cta": { en: "Explore the Tools Directory", ar: "استكشف دليل الأدوات" },

  // FAQ (Phase 2)
  "faq.badge": { en: "FREQUENTLY ASKED", ar: "أسئلة شائعة" },
  "faq.title": {
    en: "Questions? We've Got Answers",
    ar: "أسئلتك... عندنا إجاباتها",
  },
  "faq.desc": {
    en: "Everything you need to know before diving in. Can't find what you need? Reach out anytime.",
    ar: "كل اللي محتاج تعرفه قبل ما تبدأ. مش لاقي سؤالك؟ تواصل معانا في أي وقت.",
  },
  "faq.q1": {
    en: "Is Zoltai really free to use?",
    ar: "هل Zoltai مجاني فعلاً؟",
  },
  "faq.a1": {
    en: "Yes, 100%. All our guides, comparisons, and tool recommendations are completely free. We earn a small commission when you sign up for certain tools through our affiliate links — at no extra cost to you.",
    ar: "أيوه، 100%. كل الأدلة والمقارنات والترشيحات مجانية تماماً. إحنا بنكسب عمولة بسيطة لما تسجل في أدوات معينة من خلال روابطنا — بدون أي تكلفة إضافية عليك.",
  },
  "faq.q2": {
    en: "Do I need coding skills to use these AI tools?",
    ar: "هل محتاج أعرف برمجة علشان أستخدم الأدوات دي؟",
  },
  "faq.a2": {
    en: "Not at all. Zoltai focuses on no-code AI tools that anyone can use — from writers and designers to marketers and students. Every guide is written for beginners.",
    ar: "مش محتاج خالص. Zoltai بيركز على أدوات بدون برمجة يقدر أي حد يستخدمها — من الكتّاب والمصممين للمسوقين والطلاب. كل دليل مكتوب للمبتدئين.",
  },
  "faq.q3": {
    en: "How often is the content updated?",
    ar: "كل قد إيه بيتم تحديث المحتوى؟",
  },
  "faq.a3": {
    en: "We publish new articles daily and re-optimize existing guides every week to keep pricing, features, and recommendations accurate as tools evolve.",
    ar: "بنضيف مقالات جديدة كل يوم وبنحدّث الأدلة القديمة أسبوعياً علشان الأسعار والمميزات تفضل دقيقة مع تطور الأدوات.",
  },
  "faq.q4": {
    en: "Which AI tool should I start with as a beginner?",
    ar: "أي أداة AI أبدأ بيها كمبتدئ؟",
  },
  "faq.a4": {
    en: "For most beginners, we recommend starting with ChatGPT (free tier) for general tasks and Canva AI for visual work. Both are free, intuitive, and great for learning how AI can help you. See our Beginner's Guide for a complete roadmap.",
    ar: "لمعظم المبتدئين، بننصح بـ ChatGPT (الإصدار المجاني) للمهام العامة و Canva AI للتصميم. الاتنين مجانيين وسهلين ومناسبين لفهم AI. شوف دليل المبتدئين علشان خريطة كاملة.",
  },
  "faq.q5": {
    en: "Are your reviews really honest? You use affiliate links.",
    ar: "مراجعاتكم صادقة فعلاً رغم استخدام روابط إحالة؟",
  },
  "faq.a5": {
    en: "We try to be. Our articles are researched and drafted with AI from each tool's official information, we point out weaknesses, and we suggest free alternatives where they exist. Affiliate links never change the price you pay, and you should always confirm current pricing on the tool's own site.",
    ar: "بنحاول نكون كده. مقالاتنا بتتجهز وتتكتب بمساعدة AI من المعلومات الرسمية لكل أداة، وبنوضح العيوب، وبنقترح بدائل مجانية لما تكون موجودة. روابط الأفلييت مش بتغير السعر اللي بتدفعه، واتأكد دايماً من السعر الحالي على موقع الأداة نفسها.",
  },
  "faq.q6": {
    en: "Can I suggest a tool or topic for you to review?",
    ar: "ممكن أقترح أداة أو موضوع لمراجعته؟",
  },
  "faq.a6": {
    en: "Absolutely! Our best content comes from reader requests. Email us at info.zoltai@gmail.com or message us on Instagram — we read every suggestion.",
    ar: "طبعاً! أحسن محتوانا بييجي من طلبات القراء. ابعتلنا على info.zoltai@gmail.com أو راسلنا على انستجرام — بنقرأ كل اقتراح.",
  },

  // Featured Experts (Phase 3)

  // Newsletter Hero (Phase 3)
  "newsletterHero.badge": { en: "WEEKLY AI INSIGHTS", ar: "نشرة أسبوعية" },
  "newsletterHero.title1": { en: "Stay Ahead of the", ar: "اتقدم على" },
  "newsletterHero.title2": { en: "AI Curve", ar: "موجة الذكاء الاصطناعي" },
  "newsletterHero.desc": {
    en: "Get new AI tool guides and honest reviews by email. No spam, unsubscribe anytime.",
    ar: "استقبل أدلة أدوات الذكاء الاصطناعي الجديدة ومراجعات صادقة على بريدك. بدون سبام، وتقدر تلغي الاشتراك في أي وقت.",
  },
  "newsletterHero.benefit1": {
    en: "Top 3 AI tool picks every Monday",
    ar: "أفضل 3 أدوات كل يوم إثنين",
  },
  "newsletterHero.benefit2": {
    en: "Free playbooks and in-depth comparisons",
    ar: "أدلة مجانية ومقارنات متعمقة",
  },
  "newsletterHero.benefit3": {
    en: "Exclusive deals + early access tips",
    ar: "عروض حصرية + نصائح وصول مبكر",
  },
  "newsletterHero.formLabel": { en: "Get the newsletter", ar: "احصل على النشرة" },
  "newsletterHero.placeholder": { en: "you@example.com", ar: "بريدك الإلكتروني" },
  "newsletterHero.cta": { en: "Subscribe Free", ar: "اشترك مجاناً" },
  "newsletterHero.privacy": {
    en: "Free forever. We respect your inbox.",
    ar: "مجاني للأبد. نحترم بريدك.",
  },
  "newsletterHero.error": {
    en: "Something went wrong. Try again.",
    ar: "حدث خطأ ما. حاول مرة أخرى.",
  },
  "newsletterHero.successTitle": { en: "You're in!", ar: "تم الاشتراك!" },
  "newsletterHero.successDesc": {
    en: "Check your inbox in the next few minutes for a welcome email.",
    ar: "تفقد بريدك خلال دقائق للحصول على رسالة الترحيب.",
  },

  // Recent Activity notifications

  // Trust Signals (Monetization Phase 4)
  "trust.secure.title": { en: "Secure & Private", ar: "آمن ومحمي" },
  "trust.secure.desc": {
    en: "SSL-encrypted. We never share your email with third parties.",
    ar: "تشفير SSL. إيميلك مش بيتشارك مع أي طرف تاني.",
  },
  "trust.guarantee.title": { en: "Affiliate Links Disclosed", ar: "روابط الأفلييت واضحة" },
  "trust.guarantee.desc": {
    en: "We tell you when a link can earn us a commission. It never changes the price you pay.",
    ar: "بنقولك لما يكون الرابط ممكن يجيب لنا عمولة، ومش بيغيّر السعر اللي بتدفعه.",
  },
  "trust.instant.title": { en: "Instant Access", ar: "وصول فوري" },
  "trust.instant.desc": {
    en: "No waitlists. Start using these AI tools in under 60 seconds.",
    ar: "بدون قوائم انتظار. ابدأ تستخدم الأدوات في أقل من 60 ثانية.",
  },
  "trust.trusted.title": { en: "Check Before You Buy", ar: "اتأكد قبل ما تشتري" },
  "trust.trusted.desc": {
    en: "Prices and plans change often. Always confirm current pricing on the tool's own site.",
    ar: "الأسعار والباقات بتتغير كتير، فاتأكد دايماً من السعر الحالي على موقع الأداة نفسها.",
  },
  "trust.badge.ssl": { en: "HTTPS Secured", ar: "محمي بـ HTTPS" },
  "trust.badge.disclosed": { en: "Affiliate Links Disclosed", ar: "روابط الأفلييت واضحة" },
  "trust.badge.free": { en: "Free Articles", ar: "مقالات مجانية" },
};

const LangContext = createContext<LangContextType>({
  lang: "en",
  setLang: () => {},
  t: (key: string) => key,
  dir: "ltr",
});

export function useLang() {
  return useContext(LangContext);
}

// ============ PROVIDER ============
export function Providers({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const savedTheme = localStorage.getItem("zoltai-theme") as Theme;
    const savedLang = localStorage.getItem("zoltai-lang") as Lang;
    if (savedTheme) setTheme(savedTheme);
    if (savedLang) setLangState(savedLang);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("zoltai-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang);
    localStorage.setItem("zoltai-lang", lang);
  }, [lang]);

  function toggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  function setLang(l: Lang) {
    setLangState(l);
  }

  function t(key: string): string {
    return translations[key]?.[lang] || key;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <LangContext.Provider value={{ lang, setLang, t, dir: lang === "ar" ? "rtl" : "ltr" }}>
        {children}
      </LangContext.Provider>
    </ThemeContext.Provider>
  );
         }

/* =========================================================
   مشروع: تجربة المستخدم (UX/UI) ودورة التحسين التكراري (PDCA)
   ملف التفاعلات المشترك لجميع الصفحات الخمس
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initPage1Quiz();
  initPage2BeforeAfter();
  initPage3ABTest();
  initPage4PDCA();
  initPage5CaseStudy();
});

/* ---------- 1. الوضع الليلي / النهاري + القائمة للموبايل ---------- */
function initThemeToggle() {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  const saved = localStorage.getItem("bac_theme") || "light";
  root.setAttribute("data-theme", saved);
  updateThemeLabel(btn, saved);

  if (!btn) return;
  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("bac_theme", next);
    updateThemeLabel(btn, next);
  });
}

function updateThemeLabel(btn, theme) {
  if (!btn) return;
  btn.textContent = theme === "dark" ? "الوضع النهاري" : "الوضع الليلي";
}

function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

/* ---------- 2. الصفحة الأولى: اختبار التصنيف التفاعلي (UX أم UI؟) ---------- */
function initPage1Quiz() {
  const buttons = document.querySelectorAll("[data-quiz-choice]");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const box = btn.closest(".quiz-item");
      const correct = box.getAttribute("data-answer");
      const choice = btn.getAttribute("data-quiz-choice");
      const feedback = box.querySelector(".feedback");
      const explanation = box.getAttribute("data-explain");

      feedback.classList.remove("ok", "bad", "show");
      if (choice === correct) {
        feedback.classList.add("ok", "show");
        feedback.textContent = "إجابة صحيحة! " + explanation;
      } else {
        feedback.classList.add("bad", "show");
        feedback.textContent = "حاول تاني — " + explanation;
      }
    });
  });
}

/* ---------- 3. الصفحة الثانية: عرض قبل/بعد ومقياس سهولة القراءة ---------- */
function initPage2BeforeAfter() {
  const stage = document.getElementById("demoStage");
  const btnBad = document.getElementById("btnBadUi");
  const btnGood = document.getElementById("btnGoodUi");
  const statusText = document.getElementById("uiModeLabel");

  if (stage && btnBad && btnGood) {
    btnBad.addEventListener("click", () => {
      stage.classList.remove("good-ui");
      stage.classList.add("bad-ui");
      statusText.textContent = "الوضع الحالي: تصميم سيئ (ألوان متنافرة + خط صغير + زحمة)";
    });

    btnGood.addEventListener("click", () => {
      stage.classList.remove("bad-ui");
      stage.classList.add("good-ui");
      statusText.textContent = "الوضع الحالي: تصميم احترافي (تباين مريح + تسلسل واضح)";
    });
  }

  const fontSlider = document.getElementById("fontSlider");
  const fontSample = document.getElementById("fontSample");
  const fontValue = document.getElementById("fontValue");

  if (fontSlider && fontSample && fontValue) {
    fontSlider.addEventListener("input", () => {
      const size = fontSlider.value;
      fontSample.style.fontSize = size + "px";
      if (Number(size) < 14) {
        fontValue.textContent = size + "px (صغير جداً - متعب للعين)";
      } else if (Number(size) <= 20) {
        fontValue.textContent = size + "px (ممتاز ومريح للقراءة)";
      } else {
        fontValue.textContent = size + "px (مناسب للعناوين البارزة)";
      }
    });
  }
}

/* ---------- 4. الصفحة الثالثة: محاكاة اختبار A/B حيّة ---------- */
function initPage3ABTest() {
  const voteA = document.getElementById("voteA");
  const voteB = document.getElementById("voteB");
  const resetBtn = document.getElementById("resetAB");
  if (!voteA || !voteB) return;

  const storageKey = "bac_ab_votes";
  let state = JSON.parse(localStorage.getItem(storageKey) || '{"a": 3, "b": 7}');

  function render() {
    const total = state.a + state.b;
    const pctA = total ? Math.round((state.a / total) * 100) : 0;
    const pctB = total ? 100 - pctA : 0;

    document.getElementById("countA").textContent = state.a;
    document.getElementById("countB").textContent = state.b;
    document.getElementById("pctA").textContent = pctA + "%";
    document.getElementById("pctB").textContent = pctB + "%";
    document.getElementById("barA").style.width = pctA + "%";
    document.getElementById("barB").style.width = pctB + "%";

    const winnerEl = document.getElementById("abWinner");
    if (state.a === state.b) {
      winnerEl.textContent = "النتيجة متعادلة حالياً (" + total + " مشاركة) — نحتاج بيانات أكثر.";
    } else if (state.b > state.a) {
      winnerEl.textContent = "النسخة (B) متفوقة بنسبة " + pctB + "% — التصميم الواضح يحقق تفاعلاً أعلى.";
    } else {
      winnerEl.textContent = "النسخة (A) متفوقة بنسبة " + pctA + "% حسب تصويت المجموعة الحالي.";
    }
  }

  voteA.addEventListener("click", () => {
    state.a += 1;
    localStorage.setItem(storageKey, JSON.stringify(state));
    render();
  });

  voteB.addEventListener("click", () => {
    state.b += 1;
    localStorage.setItem(storageKey, JSON.stringify(state));
    render();
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state = { a: 0, b: 0 };
      localStorage.setItem(storageKey, JSON.stringify(state));
      render();
    });
  }

  render();
}

/* ---------- 5. الصفحة الرابعة: دورة PDCA التفاعلية ---------- */
function initPage4PDCA() {
  const stepBtns = document.querySelectorAll("[data-pdca]");
  const titleEl = document.getElementById("pdcaTitle");
  const descEl = document.getElementById("pdcaDesc");
  const exampleEl = document.getElementById("pdcaExample");
  if (!stepBtns.length || !titleEl) return;

  const data = {
    plan: {
      title: "1. خطط (Plan) — تحديد المشكلة والهدف",
      desc: "نجمع شكاوى المستخدمين أو نلاحظ أين يتوقف الزوار في الموقع، ثم نضع فرضية قابلة للقياس.",
      example: "مثال عملي: لاحظنا أن 60% من الطلاب يغلقون صفحة التسجيل لأنها تطلب 10 خانات دفعة واحدة. الهدف: تبسيط النموذج إلى 3 خانات فقط."
    },
    do: {
      title: "2. نفّذ (Do) — بناء التعديل على نطاق تجريبي",
      desc: "نصمم نسخة محسّنة (Prototype) ونطبقها لجزء من المستخدمين أو نختبرها عبر A/B Test.",
      example: "مثال عملي: صممنا نسخة جديدة فيها الاسم والبريد الإلكتروني وكلمة المرور فقط، وبزر واضح بلون متباين."
    },
    check: {
      title: "3. افحص (Check) — قياس النتائج بالأرقام",
      desc: "نقارن الأداء قبل التعديل وبعده باستخدام مؤشرات واضحة مثل نسبة إكمال التسجيل ووقت التنفيذ.",
      example: "مثال عملي: ارتفع معدل إكمال التسجيل من 40% إلى 82%، وانخفض متوسط الوقت من دقيقتين إلى 25 ثانية."
    },
    act: {
      title: "4. صحّح واعتمد (Act) — تعميم النجاح وبدء دورة جديدة",
      desc: "إذا نجح التعديل نُعمّمه على الموقع كله، وإذا ظهر قصور جديد نبدأ دورة PDCA جديدة لتحسينه.",
      example: "مثال عملي: اعتمدنا نموذج التسجيل السريع رسمياً، وبدأنا دورة جديدة لتحسين سرعة الصفحة على الموبايل."
    }
  };

  stepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      stepBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const key = btn.getAttribute("data-pdca");
      const item = data[key];
      if (!item) return;
      titleEl.textContent = item.title;
      descEl.textContent = item.desc;
      exampleEl.textContent = item.example;
    });
  });
}

/* ---------- 6. الصفحة الخامسة: مراحل دراسة الحالة ---------- */
function initPage5CaseStudy() {
  const tabs = document.querySelectorAll("[data-case-tab]");
  const panelTitle = document.getElementById("caseTitle");
  const panelBody = document.getElementById("caseBody");
  const panelMetric = document.getElementById("caseMetric");
  if (!tabs.length || !panelTitle) return;

  const stages = {
    v1: {
      title: "النسخة الأولى (V1) — قبل تطبيق مبادئ UX/UI",
      body: "صفحة منصة تعليمية فيها قوائم مزدحمة، ألوان باهتة، وزر «ابدأ الدرس» مخفي أسفل الصفحة دون أي هيكلة واضحة.",
      metric: "مؤشر الأداء: وقت العثور على الدرس 48 ثانية • نسبة إكمال المهمة: 45%"
    },
    v2: {
      title: "النسخة التجريبية (V2) — بعد تصميم UI واختبار A/B",
      body: "تم تقسيم المحتوى إلى بطاقات واضحة، ورفع التباين اللوني، وإجراء اختبار A/B على موقع وحجم زر «ابدأ الدرس».",
      metric: "مؤشر الأداء: وقت العثور على الدرس 14 ثانية • نسبة إكمال المهمة: 78%"
    },
    v3: {
      title: "النسخة المحسّنة (V3) — بعد دورة PDCA كاملة",
      body: "بناءً على ملاحظات الطلاب (Check)، أضفنا شريط بحث سريع وتجاوب كامل مع شاشات الموبايل، فصارت التجربة سلسة.",
      metric: "مؤشر الأداء: وقت العثور على الدرس 6 ثوانٍ • نسبة إكمال المهمة: 94%"
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const item = stages[tab.getAttribute("data-case-tab")];
      if (!item) return;
      panelTitle.textContent = item.title;
      panelBody.textContent = item.body;
      panelMetric.textContent = item.metric;
    });
  });
}

const STORAGE_KEYS = {
  users: "schemematch_users_v7",
  session: "schemematch_session_v7",
  profile: "schemematch_profile_v7",
  saved: "schemematch_saved_v7",
  docs: "schemematch_docs_v7",
  lang: "schemematch_lang_v7"
};

const T = {
  en: {
    langToggle: "தமிழ்",
    logout: "Sign out",
    authHeading: "Find government schemes made for you",
    authSub: "Choose your language and sign in to check eligible schemes and official apply links.",
    modeSignIn: "Sign in",
    modeRegister: "Create account",
    lblAuthName: "Your Name",
    phAuthName: "e.g., Siva",
    lblAuthId: "Mobile Number or Email",
    phAuthId: "e.g., 9876543210 or name@email.com",
    lblAuthPass: "Password",
    phAuthPass: "At least 4 characters",
    btnSignIn: "Continue",
    btnRegister: "Create account & continue",
    orText: "or",
    btnGuest: "Continue as Guest",
    errFill: "Please enter valid details (password must be at least 4 characters).",
    errLogin: "No matching account found. Switch to 'Create account' or continue as Guest.",
    toastWelcome: "Welcome,",
    toastGuest: "Continuing as Guest",
    detailsHeading: "Tell us a few details",
    detailsSub: "We will show only the schemes and scholarships you qualify for.",
    btnReset: "Reset",
    btnFind: "Show Eligible Schemes",
    resultsTitle: "Eligible Schemes for You",
    allResultsTitle: "All Government Schemes",
    btnEdit: "Edit details",
    btnCopy: "Copy list",
    btnShowAll: "Show All",
    btnEligibleOnly: "Eligible Only",
    eligibleBanner: "✓ ELIGIBLE FOR YOU",
    otherBanner: "OTHER SCHEME (NOT MATCHING YOUR PROFILE)",
    eligibleCountPrefix: "You are eligible for",
    eligibleCountSuffix: "schemes",
    allCountPrefix: "Showing",
    allCountSuffix: "schemes",
    docsLabel: "Required documents",
    readySuffix: "ready",
    applyText: "Apply on Official Portal ↗",
    saveBtn: "Save",
    savedBtn: "Saved ✓",
    emptyMsg: "No schemes found for this filter. Try another category or edit your details.",
    toastCopied: "Copied schemes list!",
    toastReset: "Details cleared.",
    toastOpening: "Opening official portal:"
  },
  ta: {
    langToggle: "English",
    logout: "வெளியேறு",
    authHeading: "உங்களுக்கான அரசுத் திட்டங்களைக் கண்டறியுங்கள்",
    authSub: "மொழியைத் தேர்ந்தெடுத்து உள்நுழைந்து தகுதியான திட்டங்கள் மற்றும் விண்ணப்ப இணைப்புகளைப் பாருங்கள்.",
    modeSignIn: "உள்நுழைக",
    modeRegister: "புதிய கணக்கு",
    lblAuthName: "உங்கள் பெயர்",
    phAuthName: "உதா: சிவா",
    lblAuthId: "கைபேசி எண் அல்லது மின்னஞ்சல்",
    phAuthId: "உதா: 9876543210 அல்லது name@email.com",
    lblAuthPass: "கடவுச்சொல்",
    phAuthPass: "குறைந்தது 4 எழுத்துகள்",
    btnSignIn: "தொடரவும்",
    btnRegister: "கணக்கு உருவாக்கித் தொடரவும்",
    orText: "அல்லது",
    btnGuest: "விருந்தினராகத் தொடரவும்",
    errFill: "சரியான விவரங்களை உள்ளிடவும் (கடவுச்சொல் குறைந்தது 4 எழுத்துகள் இருக்க வேண்டும்).",
    errLogin: "கணக்கு கிடைக்கவில்லை. 'புதிய கணக்கு' அல்லது விருந்தினராகத் தொடரவும்.",
    toastWelcome: "வணக்கம்,",
    toastGuest: "விருந்தினராகத் தொடர்கிறீர்கள்",
    detailsHeading: "உங்கள் விவரங்களை உள்ளிடவும்",
    detailsSub: "உங்களுக்குத் தகுதியான திட்டங்கள் மற்றும் கல்வி உதவித்தொகைகளை மட்டும் காண்பிப்போம்.",
    btnReset: "மீட்டமை",
    btnFind: "தகுதியான திட்டங்களைக் காண்க",
    resultsTitle: "உங்களுக்குத் தகுதியான திட்டங்கள்",
    allResultsTitle: "அனைத்து அரசுத் திட்டங்களும்",
    btnEdit: "விவரங்களை மாற்று",
    btnCopy: "பட்டியலை நகலெடு",
    btnShowAll: "அனைத்தையும் காட்டு",
    btnEligibleOnly: "தகுதியானவை மட்டும்",
    eligibleBanner: "✓ உங்களுக்குத் தகுதியான திட்டம்",
    otherBanner: "மற்ற திட்டம் (உங்கள் விவரங்களுக்குப் பொருந்தவில்லை)",
    eligibleCountPrefix: "உங்களுக்குத் தகுதியான திட்டங்கள்:",
    eligibleCountSuffix: "",
    allCountPrefix: "காட்டப்படும் திட்டங்கள்:",
    allCountSuffix: "",
    docsLabel: "தேவையான ஆவணங்கள்",
    readySuffix: "தயார்",
    applyText: "அதிகாரப்பூர்வ தளத்தில் விண்ணப்பிக்க ↗",
    saveBtn: "சேமி",
    savedBtn: "சேமிக்கப்பட்டது ✓",
    emptyMsg: "இந்தப் பிரிவில் திட்டங்கள் இல்லை. வேறு பிரிவைத் தேர்ந்தெடுக்கவும் அல்லது விவரங்களை மாற்றவும்.",
    toastCopied: "திட்டங்களின் பட்டியல் நகலெடுக்கப்பட்டது!",
    toastReset: "விவரங்கள் மீட்டமைக்கப்பட்டன.",
    toastOpening: "அதிகாரப்பூர்வ தளம் திறக்கப்படுகிறது:"
  }
};

const state = {
  lang: localStorage.getItem(STORAGE_KEYS.lang) || "en",
  authMode: "signin",
  session: JSON.parse(localStorage.getItem(STORAGE_KEYS.session) || "null"),
  users: JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || "[]"),
  showAllMode: false,
  activeTab: "all",
  search: "",
  savedIds: JSON.parse(localStorage.getItem(STORAGE_KEYS.saved) || "[]"),
  checkedDocs: JSON.parse(localStorage.getItem(STORAGE_KEYS.docs) || "{}")
};

const el = (id) => document.getElementById(id);

const ui = {
  userChip: el("userChip"),
  langNavBtn: el("langNavBtn"),
  logoutBtn: el("logoutBtn"),
  screenAuth: el("screenAuth"),
  screenDetails: el("screenDetails"),
  screenResults: el("screenResults"),
  authHeading: el("authHeading"),
  authSub: el("authSub"),
  langEnBtn: el("langEnBtn"),
  langTaBtn: el("langTaBtn"),
  modeSignIn: el("modeSignIn"),
  modeRegister: el("modeRegister"),
  authForm: el("authForm"),
  nameGroup: el("nameGroup"),
  lblAuthName: el("lblAuthName"),
  authName: el("authName"),
  lblAuthId: el("lblAuthId"),
  authId: el("authId"),
  lblAuthPass: el("lblAuthPass"),
  authPass: el("authPass"),
  authError: el("authError"),
  authSubmitBtn: el("authSubmitBtn"),
  orText: el("orText"),
  guestBtn: el("guestBtn"),
  detailsHeading: el("detailsHeading"),
  detailsSub: el("detailsSub"),
  detailsForm: el("detailsForm"),
  lblName: el("lblName"),
  profileName: el("profileName"),
  lblAge: el("lblAge"),
  age: el("age"),
  lblGender: el("lblGender"),
  gender: el("gender"),
  lblMarital: el("lblMarital"),
  maritalStatus: el("maritalStatus"),
  lblOccupation: el("lblOccupation"),
  occupation: el("occupation"),
  schoolTypeGroup: el("schoolTypeGroup"),
  lblSchoolType: el("lblSchoolType"),
  schoolType: el("schoolType"),
  lblIncome: el("lblIncome"),
  income: el("income"),
  lblCategory: el("lblCategory"),
  category: el("category"),
  lblArea: el("lblArea"),
  area: el("area"),
  clearDetailsBtn: el("clearDetailsBtn"),
  findBtn: el("findBtn"),
  resultsTitle: el("resultsTitle"),
  profileSummaryLine: el("profileSummaryLine"),
  editDetailsBtn: el("editDetailsBtn"),
  copySummaryBtn: el("copySummaryBtn"),
  showAllToggleBtn: el("showAllToggleBtn"),
  categoryTabs: el("categoryTabs"),
  tabAll: el("tabAll"),
  tabStudent: el("tabStudent"),
  tabWomen: el("tabWomen"),
  tabFarmer: el("tabFarmer"),
  tabEmployee: el("tabEmployee"),
  tabSenior: el("tabSenior"),
  tabSaved: el("tabSaved"),
  searchInput: el("searchInput"),
  resultsCount: el("resultsCount"),
  schemesList: el("schemesList"),
  toast: el("toast")
};

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toast(msg) {
  if (!ui.toast) return;
  ui.toast.textContent = msg;
  ui.toast.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => ui.toast.classList.remove("show"), 2500);
}

function updateStudentFieldVisibility() {
  if (!ui.schoolTypeGroup || !ui.occupation) return;
  const isStudent = ui.occupation.value === "student";
  ui.schoolTypeGroup.classList.toggle("hidden", !isStudent);
}

function goScreen(name) {
  [ui.screenAuth, ui.screenDetails, ui.screenResults].forEach((s) => s && s.classList.add("hidden"));

  if (name === "auth") {
    ui.screenAuth && ui.screenAuth.classList.remove("hidden");
    ui.logoutBtn && ui.logoutBtn.classList.add("hidden");
    ui.userChip && ui.userChip.classList.add("hidden");
  } else {
    ui.logoutBtn && ui.logoutBtn.classList.remove("hidden");
    if (state.session && ui.userChip) {
      ui.userChip.textContent = state.session.name || state.session.id || "Guest";
      ui.userChip.classList.remove("hidden");
    }
    if (name === "details") {
      updateStudentFieldVisibility();
      ui.screenDetails && ui.screenDetails.classList.remove("hidden");
    } else if (name === "results") {
      ui.screenResults && ui.screenResults.classList.remove("hidden");
      renderResults();
    }
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getProfile() {
  return {
    name: ui.profileName ? ui.profileName.value.trim() : "",
    age: ui.age ? Math.max(1, Number(ui.age.value) || 21) : 21,
    gender: ui.gender ? ui.gender.value : "female",
    maritalStatus: ui.maritalStatus ? ui.maritalStatus.value : "unmarried",
    occupation: ui.occupation ? ui.occupation.value : "student",
    schoolType: ui.schoolType ? ui.schoolType.value : "govt_school",
    income: ui.income ? Number(ui.income.value) : 250000,
    category: ui.category ? ui.category.value : "general",
    area: ui.area ? ui.area.value : "rural"
  };
}

function loadProfile() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.profile) || "null");
  if (!saved) {
    updateStudentFieldVisibility();
    return;
  }
  if (ui.profileName) ui.profileName.value = saved.name || "";
  if (ui.age) ui.age.value = saved.age || "";
  if (ui.gender) ui.gender.value = saved.gender || "female";
  if (ui.maritalStatus) ui.maritalStatus.value = saved.maritalStatus || "unmarried";
  if (ui.occupation) ui.occupation.value = saved.occupation || "student";
  if (ui.schoolType) ui.schoolType.value = saved.schoolType || "govt_school";
  if (ui.income) ui.income.value = String(saved.income || "250000");
  if (ui.category) ui.category.value = saved.category || "general";
  if (ui.area) ui.area.value = saved.area || "rural";
  updateStudentFieldVisibility();
}

function syncOptions(selectEl, mapObj) {
  if (!selectEl || !mapObj) return;
  Array.from(selectEl.options).forEach((opt) => {
    if (mapObj[opt.value]) opt.textContent = mapObj[opt.value];
  });
}

function applyLanguage() {
  const t = T[state.lang] || T.en;
  const base = (typeof UI_TEXT !== "undefined" && UI_TEXT[state.lang]) || UI_TEXT.en;
  document.documentElement.lang = state.lang;

  if (ui.langEnBtn) ui.langEnBtn.classList.toggle("active", state.lang === "en");
  if (ui.langTaBtn) ui.langTaBtn.classList.toggle("active", state.lang === "ta");
  if (ui.langNavBtn) ui.langNavBtn.textContent = t.langToggle;
  if (ui.logoutBtn) ui.logoutBtn.textContent = t.logout;

  if (ui.authHeading) ui.authHeading.textContent = t.authHeading;
  if (ui.authSub) ui.authSub.textContent = t.authSub;
  if (ui.modeSignIn) ui.modeSignIn.textContent = t.modeSignIn;
  if (ui.modeRegister) ui.modeRegister.textContent = t.modeRegister;
  if (ui.lblAuthName) ui.lblAuthName.textContent = t.lblAuthName;
  if (ui.authName) ui.authName.placeholder = t.phAuthName;
  if (ui.lblAuthId) ui.lblAuthId.textContent = t.lblAuthId;
  if (ui.authId) ui.authId.placeholder = t.phAuthId;
  if (ui.lblAuthPass) ui.lblAuthPass.textContent = t.lblAuthPass;
  if (ui.authPass) ui.authPass.placeholder = t.phAuthPass;
  if (ui.authSubmitBtn) ui.authSubmitBtn.textContent = state.authMode === "register" ? t.btnRegister : t.btnSignIn;
  if (ui.orText) ui.orText.textContent = t.orText;
  if (ui.guestBtn) ui.guestBtn.textContent = t.btnGuest;

  if (ui.detailsHeading) ui.detailsHeading.textContent = t.detailsHeading;
  if (ui.detailsSub) ui.detailsSub.textContent = t.detailsSub;
  if (ui.clearDetailsBtn) ui.clearDetailsBtn.textContent = t.btnReset;
  if (ui.findBtn) ui.findBtn.textContent = t.btnFind;

  if (ui.lblName) ui.lblName.textContent = base.lblName;
  if (ui.profileName) ui.profileName.placeholder = base.namePlaceholder;
  if (ui.lblAge) ui.lblAge.textContent = base.lblAge;
  if (ui.lblGender) ui.lblGender.textContent = base.lblGender;
  if (ui.lblMarital) ui.lblMarital.textContent = base.lblMarital;
  if (ui.lblOccupation) ui.lblOccupation.textContent = base.lblOccupation;
  if (ui.lblSchoolType && base.lblSchoolType) ui.lblSchoolType.textContent = base.lblSchoolType;
  if (ui.lblIncome) ui.lblIncome.textContent = base.lblIncome;
  if (ui.lblCategory) ui.lblCategory.textContent = base.lblCategory;
  if (ui.lblArea) ui.lblArea.textContent = base.lblArea;

  syncOptions(ui.gender, base.genders);
  syncOptions(ui.maritalStatus, base.maritals);
  syncOptions(ui.occupation, base.occupations);
  syncOptions(ui.schoolType, base.schoolTypes);
  syncOptions(ui.income, base.incomes);
  syncOptions(ui.category, base.categories);
  syncOptions(ui.area, base.areas);

  if (ui.resultsTitle) ui.resultsTitle.textContent = state.showAllMode ? t.allResultsTitle : t.resultsTitle;
  if (ui.showAllToggleBtn) ui.showAllToggleBtn.textContent = state.showAllMode ? t.btnEligibleOnly : t.btnShowAll;
  if (ui.editDetailsBtn) ui.editDetailsBtn.textContent = t.btnEdit;
  if (ui.copySummaryBtn) ui.copySummaryBtn.textContent = t.btnCopy;

  if (ui.tabAll) ui.tabAll.textContent = base.tabAll;
  if (ui.tabStudent) ui.tabStudent.textContent = base.tabStudent;
  if (ui.tabWomen) ui.tabWomen.textContent = base.tabWomen;
  if (ui.tabFarmer) ui.tabFarmer.textContent = base.tabFarmer;
  if (ui.tabEmployee) ui.tabEmployee.textContent = base.tabEmployee;
  if (ui.tabSenior) ui.tabSenior.textContent = base.tabSenior;
  if (ui.tabSaved) ui.tabSaved.textContent = `${base.tabSaved} (${state.savedIds.length})`;
  if (ui.searchInput) ui.searchInput.placeholder = base.searchPlaceholder;
}

function setLang(newLang) {
  state.lang = newLang;
  localStorage.setItem(STORAGE_KEYS.lang, state.lang);
  applyLanguage();
  if (ui.screenResults && !ui.screenResults.classList.contains("hidden")) {
    renderResults();
  }
}

function checkEligibility(scheme, p) {
  const r = scheme.rules || {};
  const base = (typeof UI_TEXT !== "undefined" && UI_TEXT[state.lang]) || UI_TEXT.en;
  const reasons = [];

  if (r.minAge && p.age < r.minAge) return null;
  if (r.maxAge && p.age > r.maxAge) return null;
  if (r.minAge || r.maxAge) reasons.push(`${base.lblAge}: ${p.age}`);

  if (r.genders && !r.genders.includes(p.gender)) return null;
  if (r.genders) reasons.push(base.genders[p.gender]);

  if (r.maritals && !r.maritals.includes(p.maritalStatus)) return null;
  if (r.maritals) reasons.push(base.maritals[p.maritalStatus]);

  if (r.occupations && !r.occupations.includes(p.occupation)) return null;
  if (r.occupations) reasons.push(base.occupations[p.occupation]);

  if (r.schoolTypes && !r.schoolTypes.includes(p.schoolType)) return null;
  if (r.schoolTypes && base.schoolTypes) reasons.push(base.schoolTypes[p.schoolType]);

  if (r.maxIncome && p.income > r.maxIncome) return null;
  if (r.maxIncome) reasons.push(base.incomes[String(p.income)]);

  if (r.categories && !r.categories.includes(p.category)) return null;
  if (r.categories) reasons.push(base.categories[p.category]);

  if (r.customCheck && !r.customCheck(p)) return null;

  return reasons;
}

function getDisplaySchemes() {
  if (typeof SCHEMES_DATA === "undefined") return [];
  const p = getProfile();
  const q = state.search.trim().toLowerCase();

  return SCHEMES_DATA.map((scheme) => {
    const reasons = checkEligibility(scheme, p);
    return {
      scheme,
      eligible: Boolean(reasons),
      reasons: reasons || []
    };
  }).filter(({ scheme, eligible }) => {
    if (!state.showAllMode && !eligible) return false;

    if (state.showAllMode) {
      if (state.activeTab === "saved" && !state.savedIds.includes(scheme.id)) return false;
      if (state.activeTab !== "all" && state.activeTab !== "saved" && scheme.tab !== state.activeTab) {
        return false;
      }
    }

    if (q) {
      const text = [
        scheme.title.en,
        scheme.title.ta,
        scheme.benefit.en,
        scheme.benefit.ta,
        scheme.desc.en,
        scheme.desc.ta,
        scheme.portalName
      ]
        .join(" ")
        .toLowerCase();
      if (!text.includes(q)) return false;
    }

    return true;
  });
}

function renderResults() {
  if (!ui.schemesList) return;
  const t = T[state.lang] || T.en;
  const base = (typeof UI_TEXT !== "undefined" && UI_TEXT[state.lang]) || UI_TEXT.en;
  const p = getProfile();

  if (ui.categoryTabs) ui.categoryTabs.classList.toggle("hidden", !state.showAllMode);
  if (ui.showAllToggleBtn) ui.showAllToggleBtn.classList.toggle("active-mode", state.showAllMode);
  if (ui.resultsTitle) ui.resultsTitle.textContent = state.showAllMode ? t.allResultsTitle : t.resultsTitle;
  if (ui.showAllToggleBtn) ui.showAllToggleBtn.textContent = state.showAllMode ? t.btnEligibleOnly : t.btnShowAll;

  const prefix = p.name ? `${p.name} • ` : "";
  const schoolNote = p.occupation === "student" && base.schoolTypes ? ` (${base.schoolTypes[p.schoolType]})` : "";
  if (ui.profileSummaryLine) {
    ui.profileSummaryLine.textContent = `${prefix}${p.age} • ${base.genders[p.gender]} • ${base.maritals[p.maritalStatus]} • ${base.occupations[p.occupation]}${schoolNote} • ${base.incomes[String(p.income)]} • ${base.categories[p.category]} • ${base.areas[p.area]}`;
  }

  if (ui.tabSaved) ui.tabSaved.textContent = `${base.tabSaved} (${state.savedIds.length})`;

  const items = getDisplaySchemes();
  if (ui.resultsCount) {
    ui.resultsCount.textContent = state.showAllMode
      ? `${t.allCountPrefix} ${items.length} ${t.allCountSuffix}`.trim()
      : `${t.eligibleCountPrefix} ${items.length} ${t.eligibleCountSuffix}`.trim();
  }

  if (items.length === 0) {
    ui.schemesList.innerHTML = `<div class="empty-box">${esc(t.emptyMsg)}</div>`;
    return;
  }

  ui.schemesList.innerHTML = items
    .map(({ scheme, eligible, reasons }) => {
      const isSaved = state.savedIds.includes(scheme.id);
      const docs = scheme.docs[state.lang] || scheme.docs.en;
      const doneList = state.checkedDocs[scheme.id] || [];
      const doneCount = docs.filter((_, i) => doneList.includes(i)).length;

      const docsHtml = docs
        .map((d, i) => {
          const checked = doneList.includes(i);
          return `
            <label class="doc-check ${checked ? "done" : ""}">
              <input type="checkbox" data-sid="${esc(scheme.id)}" data-didx="${i}" ${checked ? "checked" : ""} />
              <span>${esc(d)}</span>
            </label>
          `;
        })
        .join("");

      const reasonsHtml = eligible
        ? `<div class="match-reasons">${reasons
            .slice(0, 5)
            .map((r) => `<span class="reason-pill">✓ ${esc(r)}</span>`)
            .join("")}</div>`
        : "";

      return `
        <article class="scheme-item ${eligible ? "is-eligible" : ""}">
          <div class="eligibility-banner ${eligible ? "banner-eligible" : "banner-other"}">
            <span>${esc(eligible ? t.eligibleBanner : t.otherBanner)}</span>
            <div class="banner-right">
              <span class="gov-source">${esc(scheme.gov[state.lang] || scheme.gov.en)}</span>
              <button type="button" class="save-btn ${isSaved ? "active" : ""}" data-saveid="${esc(scheme.id)}">
                ${esc(isSaved ? t.savedBtn : t.saveBtn)}
              </button>
            </div>
          </div>

          <h2>${esc(scheme.title[state.lang] || scheme.title.en)}</h2>
          <div class="benefit-line">${esc(scheme.benefit[state.lang] || scheme.benefit.en)}</div>
          <p>${esc(scheme.desc[state.lang] || scheme.desc.en)}</p>
          ${reasonsHtml}

          <div class="doc-section">
            <div class="doc-header">
              <span>${esc(t.docsLabel)}</span>
              <span class="doc-count">${doneCount}/${docs.length} ${esc(t.readySuffix)}</span>
            </div>
            <div class="doc-grid">${docsHtml}</div>
          </div>

          <div class="scheme-footer">
            <span class="portal-url">${esc(scheme.portalName)}</span>
            <button type="button" class="btn-solid apply-btn" data-apply-url="${esc(scheme.applyUrl)}">
              ${esc(t.applyText)}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function openOfficialPortal(url) {
  if (!url) return;
  toast(`${(T[state.lang] || T.en).toastOpening} ${url}`);
  const win = window.open(url, "_blank", "noopener");
  if (!win || win.closed || typeof win.closed === "undefined") {
    window.location.href = url;
  }
}

// Events
if (ui.langEnBtn) ui.langEnBtn.addEventListener("click", () => setLang("en"));
if (ui.langTaBtn) ui.langTaBtn.addEventListener("click", () => setLang("ta"));
if (ui.langNavBtn) ui.langNavBtn.addEventListener("click", () => setLang(state.lang === "en" ? "ta" : "en"));
if (ui.occupation) ui.occupation.addEventListener("change", updateStudentFieldVisibility);

[ui.modeSignIn, ui.modeRegister].forEach((btn) => {
  if (!btn) return;
  btn.addEventListener("click", () => {
    ui.modeSignIn && ui.modeSignIn.classList.remove("active");
    ui.modeRegister && ui.modeRegister.classList.remove("active");
    btn.classList.add("active");
    state.authMode = btn.dataset.mode;
    if (ui.nameGroup) ui.nameGroup.classList.toggle("hidden", state.authMode !== "register");
    if (ui.authError) ui.authError.classList.add("hidden");
    applyLanguage();
  });
});

if (ui.authForm) {
  ui.authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const t = T[state.lang] || T.en;
    const idVal = ui.authId ? ui.authId.value.trim() : "";
    const passVal = ui.authPass ? ui.authPass.value.trim() : "";
    const nameVal = ui.authName ? ui.authName.value.trim() : "";

    if (!idVal || passVal.length < 4 || (state.authMode === "register" && !nameVal)) {
      if (ui.authError) {
        ui.authError.textContent = t.errFill;
        ui.authError.classList.remove("hidden");
      }
      return;
    }

    if (state.authMode === "register") {
      const newUser = { name: nameVal, id: idVal, pass: passVal };
      state.users = state.users.filter((u) => u.id !== idVal).concat(newUser);
      localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(state.users));
      state.session = { name: nameVal, id: idVal };
      localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(state.session));
      if (ui.authError) ui.authError.classList.add("hidden");
      toast(`${t.toastWelcome} ${nameVal}`);
      goScreen("details");
    } else {
      const user = state.users.find((u) => u.id === idVal && u.pass === passVal);
      if (!user) {
        if (ui.authError) {
          ui.authError.textContent = t.errLogin;
          ui.authError.classList.remove("hidden");
        }
        return;
      }
      state.session = { name: user.name, id: user.id };
      localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(state.session));
      if (ui.authError) ui.authError.classList.add("hidden");
      toast(`${t.toastWelcome} ${user.name}`);
      goScreen("details");
    }
  });
}

if (ui.guestBtn) {
  ui.guestBtn.addEventListener("click", () => {
    state.session = { name: "Guest", id: "guest" };
    localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(state.session));
    if (ui.authError) ui.authError.classList.add("hidden");
    toast((T[state.lang] || T.en).toastGuest);
    goScreen("details");
  });
}

if (ui.logoutBtn) {
  ui.logoutBtn.addEventListener("click", () => {
    state.session = null;
    localStorage.removeItem(STORAGE_KEYS.session);
    goScreen("auth");
  });
}

if (ui.detailsForm) {
  ui.detailsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const p = getProfile();
    if (!p.name && state.session && state.session.name !== "Guest") {
      p.name = state.session.name;
    }
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(p));
    state.showAllMode = false;
    state.activeTab = "all";
    document.querySelectorAll(".pill").forEach((pill) => pill.classList.remove("active"));
    if (ui.tabAll) ui.tabAll.classList.add("active");
    goScreen("results");
  });
}

if (ui.clearDetailsBtn) {
  ui.clearDetailsBtn.addEventListener("click", () => {
    if (ui.detailsForm) ui.detailsForm.reset();
    if (ui.profileName) ui.profileName.value = "";
    if (ui.age) ui.age.value = "";
    updateStudentFieldVisibility();
    localStorage.removeItem(STORAGE_KEYS.profile);
    toast((T[state.lang] || T.en).toastReset);
  });
}

if (ui.editDetailsBtn) ui.editDetailsBtn.addEventListener("click", () => goScreen("details"));

if (ui.showAllToggleBtn) {
  ui.showAllToggleBtn.addEventListener("click", () => {
    state.showAllMode = !state.showAllMode;
    state.activeTab = "all";
    document.querySelectorAll(".pill").forEach((pill) => pill.classList.remove("active"));
    if (ui.tabAll) ui.tabAll.classList.add("active");
    renderResults();
  });
}

if (ui.categoryTabs) {
  ui.categoryTabs.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    document.querySelectorAll(".pill").forEach((elItem) => elItem.classList.remove("active"));
    pill.classList.add("active");
    state.activeTab = pill.dataset.tab;
    renderResults();
  });
}

if (ui.searchInput) {
  ui.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderResults();
  });
}

if (ui.schemesList) {
  ui.schemesList.addEventListener("click", (e) => {
    const applyBtn = e.target.closest("[data-apply-url]");
    if (applyBtn) {
      openOfficialPortal(applyBtn.dataset.applyUrl);
      return;
    }

    const btn = e.target.closest("[data-saveid]");
    if (!btn) return;
    const id = btn.dataset.saveid;
    state.savedIds = state.savedIds.includes(id)
      ? state.savedIds.filter((x) => x !== id)
      : state.savedIds.concat(id);
    localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(state.savedIds));
    renderResults();
  });

  ui.schemesList.addEventListener("change", (e) => {
    const box = e.target.closest("input[type='checkbox'][data-sid]");
    if (!box) return;
    const sid = box.dataset.sid;
    const didx = Number(box.dataset.didx);
    const set = new Set(state.checkedDocs[sid] || []);
    if (box.checked) set.add(didx);
    else set.delete(didx);
    state.checkedDocs[sid] = Array.from(set);
    localStorage.setItem(STORAGE_KEYS.docs, JSON.stringify(state.checkedDocs));
    renderResults();
  });
}

if (ui.copySummaryBtn) {
  ui.copySummaryBtn.addEventListener("click", async () => {
    const matches = getDisplaySchemes();
    const lines = matches.map(
      ({ scheme }, i) =>
        `${i + 1}. ${scheme.title[state.lang] || scheme.title.en}\n   ${scheme.benefit[state.lang] || scheme.benefit.en}\n   ${scheme.applyUrl}`
    );
    try {
      await navigator.clipboard.writeText(lines.join("\n\n"));
    } catch (_) {}
    toast((T[state.lang] || T.en).toastCopied);
  });
}

// Start
loadProfile();
applyLanguage();
goScreen(state.session ? "details" : "auth");

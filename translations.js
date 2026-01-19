// translations.js - Complete Multi-language Support for All Pages

const translations = {
  en: {
    // Common
    selectLanguage: "Language",
    
    // Navigation
    home: "Home",
    login: "Login",
    upload: "Upload",
    userForm: "User Form",
    history: "History",
    about: "About",
    
    // Footer
    footer: "© 2025 PostOffice CertEase | Built for CSC & Post Office",
    
    // Login Page
    loginTitle: "🔐 CertEase – Login",
    loginSubtitle: "Secure access for Post Office operators",
    usernameLabel: "Username",
    passwordLabel: "Password",
    usernamePlaceholder: "Enter username",
    passwordPlaceholder: "Enter password",
    showPassword: "Show password",
    loginButton: "Login",
    registerButton: "Register",
    continueBtn: "Continue",
    logoutBtn: "Logout",
    switchAccount: "Switch account",
    signedInAs: "Signed in as",
    useAccountOrSwitch: "Use this account or switch to another",
    tipLabel: "Tip:",
    tipText: "Passwords are stored locally (hashed). This demo is client-only – for production you need a backend.",
    
    // Login Messages
    enterCredentials: "Enter username and password.",
    usernameTooShort: "Username must be 2+ characters.",
    usernameNoSpaces: "Username cannot contain spaces.",
    passwordTooShort: "Password must be at least 4 characters.",
    usernameExists: "Username already exists. Try another.",
    creatingAccount: "Creating account...",
    registeredSuccess: "Registered and logged in. Redirecting...",
    signingIn: "Signing in...",
    userNotFound: "User not found. Please register.",
    invalidCredentials: "Invalid credentials.",
    loginSuccess: "Login successful. Redirecting...",
    invalidPassword: "Invalid username or password.",
    loggedOut: "Logged out.",
    
    // Home Page
    welcomeTitle: "Welcome to PostOffice CertEase",
    welcomeSubtitle: "A lightweight assistant for certificate uploads – validate, compress, and manage with ease.",
    welcomeDesc: "Helping Post Office CSCs and Digital Seva Kendras serve citizens better with smart document processing.",
    startUpload: "🚀 Start Upload",
    easyUpload: "Easy Upload",
    easyUploadDesc: "Drag and drop multiple files or click to browse",
    autoCompress: "Auto Compress",
    autoCompressDesc: "Automatically reduces files under 250KB",
    formatConvert: "Format Convert",
    formatConvertDesc: "Convert JPG, PNG to portal-ready PDFs",
    multiLanguage: "Multi-Language",
    multiLanguageDesc: "English, Marathi, and Hindi support",
    
    // Upload Page
    uploadTitle: "📂 Bulk Upload & Compress Certificates",
    uploadAnySize: "Upload files of any size – they will be automatically compressed to under 250KB and converted to PDF format for Maharashtra government portals.",
    documentInfo: "📋 Document Information",
    certType: "Certificate Type",
    selectCertType: "Select Certificate Type",
    incomeCert: "Income Certificate",
    casteCert: "Caste Certificate",
    residenceCert: "Domicile/Residence Certificate",
    birthCert: "Birth Certificate",
    deathCert: "Death Certificate",
    ageCert: "Age Certificate",
    nationalityCert: "Nationality Certificate",
    otherDoc: "Other Document",
    targetPortal: "Target Portal (Maharashtra)",
    selectPortal: "Select Portal",
    eligibilityCheck: "✅ I confirm this document is eligible for the selected portal",
    compressionSettings: "⚙️ Compression Settings",
    maxWidth: "Max Width (px)",
    imageQuality: "Image Quality (0.3–0.8)",
    compressionNote: "💡 System will automatically compress files to under 250KB. Lower values = more compression. Adjust if needed.",
    selectCertFirst: "📂 Select Certificate Type and Portal First",
    checkEligibility: "📂 Check the eligibility box to enable upload",
    clickToUpload: "📁 Click to Upload Certificates (JPEG, PNG, PDF)",
    preview: "Preview",
    originalName: "Original Name",
    size: "Size",
    actions: "Actions",
    status: "Status",
    downloadPDF: "Download PDF",
    processing: "⏳ Processing...",
    compressing: "📄 Compressing...",
    
    // User Form Page
    userProfileTitle: "👤 User Profile Form",
    fullName: "Full Name",
    aadharNumber: "Aadhar Number",
    mobileNumber: "Mobile Number",
    email: "Email",
    address: "Address",
    saveProfile: "Save Profile",
    clearForm: "Clear Form",
    userFormNote: "ℹ️ Note: Certificate type and portal selection has been moved to the Upload page for better workflow.",
    
    // History Page
    historyTitle: "📜 Upload History",
    fileName: "File Name",
    type: "Type",
    date: "Date",
    noHistory: "No upload history yet",
    startUploading: "Start uploading files to see them here",
    clearHistory: "🗑️ Clear History",
    
    // About Page
    aboutTitle: "ℹ️ About PostOffice CertEase",
    projectOverview: "🎯 Project Overview",
    problemStatement: "❓ Problem Statement",
    keyFeatures: "✨ Key Features",
    targetUsers: "🎯 Target Users",
    validationRules: "📋 File Validation Rules",
    techStack: "🛠️ Technology Stack",
    futureEnhancements: "🚀 Future Enhancements",
    mission: "💡 Mission",
  },
  
  mr: {
    // Common
    selectLanguage: "भाषा",
    
    // Navigation
    home: "मुख्यपृष्ठ",
    login: "लॉगिन",
    upload: "अपलोड",
    userForm: "वापरकर्ता फॉर्म",
    history: "इतिहास",
    about: "बद्दल",
    
    // Footer
    footer: "© 2025 पोस्टऑफिस सर्टईज | CSC आणि पोस्ट ऑफिससाठी तयार",
    
    // Login Page
    loginTitle: "🔐 सर्टईज – लॉगिन",
    loginSubtitle: "पोस्ट ऑफिस ऑपरेटरसाठी सुरक्षित प्रवेश",
    usernameLabel: "वापरकर्तानाव",
    passwordLabel: "संकेतशब्द",
    usernamePlaceholder: "वापरकर्तानाव प्रविष्ट करा",
    passwordPlaceholder: "संकेतशब्द प्रविष्ट करा",
    showPassword: "संकेतशब्द दाखवा",
    loginButton: "लॉगिन",
    registerButton: "नोंदणी करा",
    continueBtn: "सुरू ठेवा",
    logoutBtn: "लॉगआउट",
    switchAccount: "खाते बदला",
    signedInAs: "साइन इन केले आहे",
    useAccountOrSwitch: "हे खाते वापरा किंवा दुसर्‍यावर स्विच करा",
    tipLabel: "सूचना:",
    tipText: "संकेतशब्द स्थानिक पातळीवर संग्रहित केले जातात. हा डेमो फक्त क्लायंट-साइड आहे.",
    
    // Login Messages
    enterCredentials: "वापरकर्तानाव आणि संकेतशब्द प्रविष्ट करा.",
    usernameTooShort: "वापरकर्तानाव किमान 2 वर्ण असणे आवश्यक आहे.",
    usernameNoSpaces: "वापरकर्तानावात रिक्त स्थाने असू शकत नाहीत.",
    passwordTooShort: "संकेतशब्द किमान 4 वर्ण असणे आवश्यक आहे.",
    usernameExists: "वापरकर्तानाव आधीपासूनच अस्तित्वात आहे. कृपया दुसरे निवडा.",
    creatingAccount: "खाते तयार करत आहे...",
    registeredSuccess: "नोंदणी झाली आणि लॉग इन झाले. पुनर्निर्देशन...",
    signingIn: "साइन इन करत आहे...",
    userNotFound: "वापरकर्ता सापडला नाही. कृपया नोंदणी करा.",
    invalidCredentials: "अवैध क्रेडेन्शियल्स.",
    loginSuccess: "लॉगिन यशस्वी. पुनर्निर्देशन...",
    invalidPassword: "अवैध वापरकर्तानाव किंवा संकेतशब्द.",
    loggedOut: "लॉग आउट झाले.",
    
    // Home Page
    welcomeTitle: "पोस्टऑफिस सर्टईजमध्ये आपले स्वागत आहे",
    welcomeSubtitle: "प्रमाणपत्र अपलोडसाठी एक हलके सहाय्यक – सत्यापित करा, संकुचित करा आणि सहजपणे व्यवस्थापित करा.",
    welcomeDesc: "स्मार्ट दस्तऐवज प्रक्रियेसह नागरिकांना चांगल्या प्रकारे सेवा देण्यासाठी पोस्ट ऑफिस CSC आणि डिजिटल सेवा केंद्रांना मदत करणे.",
    startUpload: "🚀 अपलोड सुरू करा",
    easyUpload: "सोपे अपलोड",
    easyUploadDesc: "अनेक फायली ड्रॅग आणि ड्रॉप करा किंवा ब्राउझ करण्यासाठी क्लिक करा",
    autoCompress: "स्वयं संकुचित",
    autoCompressDesc: "आपोआप 250KB खाली फायली कमी करते",
    formatConvert: "स्वरूप रूपांतर",
    formatConvertDesc: "JPG, PNG ला पोर्टल-तयार PDF मध्ये रूपांतरित करा",
    multiLanguage: "बहु-भाषा",
    multiLanguageDesc: "इंग्रजी, मराठी आणि हिंदी समर्थन",
    
    // Upload Page
    uploadTitle: "📂 मोठ्या प्रमाणावर अपलोड आणि संकुचित प्रमाणपत्रे",
    uploadAnySize: "कोणत्याही आकाराच्या फायली अपलोड करा – त्या आपोआप 250KB खाली संकुचित केल्या जातील आणि महाराष्ट्र सरकारी पोर्टलसाठी PDF स्वरूपात रूपांतरित केल्या जातील.",
    documentInfo: "📋 दस्तऐवज माहिती",
    certType: "प्रमाणपत्र प्रकार",
    selectCertType: "प्रमाणपत्र प्रकार निवडा",
    incomeCert: "उत्पन्न प्रमाणपत्र",
    casteCert: "जात प्रमाणपत्र",
    residenceCert: "अधिवास प्रमाणपत्र",
    birthCert: "जन्म दाखला",
    deathCert: "मृत्यू दाखला",
    ageCert: "वय प्रमाणपत्र",
    nationalityCert: "राष्ट्रीयत्व प्रमाणपत्र",
    otherDoc: "इतर दस्तऐवज",
    targetPortal: "लक्ष्य पोर्टल (महाराष्ट्र)",
    selectPortal: "पोर्टल निवडा",
    eligibilityCheck: "✅ मी पुष्टी करतो की हा दस्तऐवज निवडलेल्या पोर्टलसाठी पात्र आहे",
    compressionSettings: "⚙️ संकुचन सेटिंग्ज",
    maxWidth: "कमाल रुंदी (px)",
    imageQuality: "प्रतिमा गुणवत्ता (0.3–0.8)",
    compressionNote: "💡 प्रणाली आपोआप 250KB खाली फायली संकुचित करेल. कमी मूल्ये = अधिक संकुचन. आवश्यक असल्यास समायोजित करा.",
    selectCertFirst: "📂 प्रथम प्रमाणपत्र प्रकार आणि पोर्टल निवडा",
    checkEligibility: "📂 अपलोड सक्षम करण्यासाठी पात्रता बॉक्स तपासा",
    clickToUpload: "📁 प्रमाणपत्रे अपलोड करण्यासाठी क्लिक करा (JPEG, PNG, PDF)",
    preview: "पूर्वावलोकन",
    originalName: "मूळ नाव",
    size: "आकार",
    actions: "क्रिया",
    status: "स्थिती",
    downloadPDF: "PDF डाउनलोड करा",
    processing: "⏳ प्रक्रिया सुरू आहे...",
    compressing: "📄 संकुचित करत आहे...",
    
    // User Form Page
    userProfileTitle: "👤 वापरकर्ता प्रोफाइल फॉर्म",
    fullName: "पूर्ण नाव",
    aadharNumber: "आधार क्रमांक",
    mobileNumber: "मोबाइल क्रमांक",
    email: "ईमेल",
    address: "पत्ता",
    saveProfile: "प्रोफाइल जतन करा",
    clearForm: "फॉर्म साफ करा",
    userFormNote: "ℹ️ टीप: चांगल्या कार्यप्रवाहासाठी प्रमाणपत्र प्रकार आणि पोर्टल निवड अपलोड पृष्ठावर हलवली गेली आहे.",
    
    // History Page
    historyTitle: "📜 अपलोड इतिहास",
    fileName: "फाइल नाव",
    type: "प्रकार",
    date: "तारीख",
    noHistory: "अद्याप कोणताही अपलोड इतिहास नाही",
    startUploading: "त्यांना येथे पाहण्यासाठी फायली अपलोड करणे सुरू करा",
    clearHistory: "🗑️ इतिहास साफ करा",
    
    // About Page
    aboutTitle: "ℹ️ पोस्टऑफिस सर्टईज बद्दल",
    projectOverview: "🎯 प्रकल्प विहंगावलोकन",
    problemStatement: "❓ समस्या विधान",
    keyFeatures: "✨ मुख्य वैशिष्ट्ये",
    targetUsers: "🎯 लक्ष्य वापरकर्ते",
    validationRules: "📋 फाइल प्रमाणीकरण नियम",
    techStack: "🛠️ तंत्रज्ञान स्टॅक",
    futureEnhancements: "🚀 भविष्यातील सुधारणा",
    mission: "💡 ध्येय",
  },
  
  hi: {
    // Common
    selectLanguage: "भाषा",
    
    // Navigation
    home: "होम",
    login: "लॉगिन",
    upload: "अपलोड",
    userForm: "उपयोगकर्ता फॉर्म",
    history: "इतिहास",
    about: "के बारे में",
    
    // Footer
    footer: "© 2025 पोस्टऑफिस सर्टईज़ | CSC और पोस्ट ऑफिस के लिए निर्मित",
    
    // Login Page
    loginTitle: "🔐 सर्टईज़ – लॉगिन",
    loginSubtitle: "पोस्ट ऑफिस ऑपरेटरों के लिए सुरक्षित पहुंच",
    usernameLabel: "उपयोगकर्ता नाम",
    passwordLabel: "पासवर्ड",
    usernamePlaceholder: "उपयोगकर्ता नाम दर्ज करें",
    passwordPlaceholder: "पासवर्ड दर्ज करें",
    showPassword: "पासवर्ड दिखाएं",
    loginButton: "लॉगिन",
    registerButton: "पंजीकरण करें",
    continueBtn: "जारी रखें",
    logoutBtn: "लॉगआउट",
    switchAccount: "खाता बदलें",
    signedInAs: "साइन इन किया गया",
    useAccountOrSwitch: "इस खाते का उपयोग करें या दूसरे पर स्विच करें",
    tipLabel: "टिप:",
    tipText: "पासवर्ड स्थानीय रूप से संग्रहीत हैं। यह डेमो केवल क्लाइंट-साइड है।",
    
    // Login Messages
    enterCredentials: "उपयोगकर्ता नाम और पासवर्ड दर्ज करें।",
    usernameTooShort: "उपयोगकर्ता नाम कम से कम 2 वर्ण होना चाहिए।",
    usernameNoSpaces: "उपयोगकर्ता नाम में रिक्त स्थान नहीं हो सकते।",
    passwordTooShort: "पासवर्ड कम से कम 4 वर्ण होना चाहिए।",
    usernameExists: "उपयोगकर्ता नाम पहले से मौजूद है। कृपया दूसरा चुनें।",
    creatingAccount: "खाता बना रहे हैं...",
    registeredSuccess: "पंजीकृत और लॉग इन हो गए। पुनर्निर्देशन...",
    signingIn: "साइन इन हो रहा है...",
    userNotFound: "उपयोगकर्ता नहीं मिला। कृपया पंजीकरण करें।",
    invalidCredentials: "अमान्य क्रेडेंशियल्स।",
    loginSuccess: "लॉगिन सफल। पुनर्निर्देशन...",
    invalidPassword: "अमान्य उपयोगकर्ता नाम या पासवर्ड।",
    loggedOut: "लॉग आउट हो गए।",
    
    // Home Page
    welcomeTitle: "पोस्टऑफिस सर्टईज़ में आपका स्वागत है",
    welcomeSubtitle: "प्रमाणपत्र अपलोड के लिए एक हल्का सहायक – सत्यापित करें, संकुचित करें और आसानी से प्रबंधित करें।",
    welcomeDesc: "स्मार्ट दस्तावेज़ प्रसंस्करण के साथ नागरिकों की बेहतर सेवा के लिए पोस्ट ऑफिस CSC और डिजिटल सेवा केंद्रों की मदद करना।",
    startUpload: "🚀 अपलोड शुरू करें",
    easyUpload: "आसान अपलोड",
    easyUploadDesc: "कई फ़ाइलें ड्रैग और ड्रॉप करें या ब्राउज़ करने के लिए क्लिक करें",
    autoCompress: "ऑटो कम्प्रेस",
    autoCompressDesc: "स्वचालित रूप से 250KB से कम फ़ाइलें कम करता है",
    formatConvert: "प्रारूप रूपांतरण",
    formatConvertDesc: "JPG, PNG को पोर्टल-तैयार PDF में बदलें",
    multiLanguage: "बहु-भाषा",
    multiLanguageDesc: "अंग्रेज़ी, मराठी और हिंदी समर्थन",
    
    // Upload Page
    uploadTitle: "📂 थोक अपलोड और संकुचित प्रमाणपत्र",
    uploadAnySize: "किसी भी आकार की फ़ाइलें अपलोड करें – वे स्वचालित रूप से 250KB से कम संकुचित की जाएंगी और महाराष्ट्र सरकारी पोर्टल के लिए PDF प्रारूप में परिवर्तित की जाएंगी।",
    documentInfo: "📋 दस्तावेज़ जानकारी",
    certType: "प्रमाणपत्र प्रकार",
    selectCertType: "प्रमाणपत्र प्रकार चुनें",
    incomeCert: "आय प्रमाण पत्र",
    casteCert: "जाति प्रमाण पत्र",
    residenceCert: "निवास प्रमाण पत्र",
    birthCert: "जन्म प्रमाण पत्र",
    deathCert: "मृत्यु प्रमाण पत्र",
    ageCert: "आयु प्रमाण पत्र",
    nationalityCert: "राष्ट्रीयता प्रमाण पत्र",
    otherDoc: "अन्य दस्तावेज़",
    targetPortal: "लक्ष्य पोर्टल (महाराष्ट्र)",
    selectPortal: "पोर्टल चुनें",
    eligibilityCheck: "✅ मैं पुष्टि करता हूं कि यह दस्तावेज़ चयनित पोर्टल के लिए पात्र है",
    compressionSettings: "⚙️ संपीड़न सेटिंग्स",
    maxWidth: "अधिकतम चौड़ाई (px)",
    imageQuality: "छवि गुणवत्ता (0.3–0.8)",
    compressionNote: "💡 सिस्टम स्वचालित रूप से 250KB से कम फ़ाइलों को संपीड़ित करेगा। कम मूल्य = अधिक संपीड़न। यदि आवश्यक हो तो समायोजित करें।",
    selectCertFirst: "📂 पहले प्रमाणपत्र प्रकार और पोर्टल चुनें",
    checkEligibility: "📂 अपलोड सक्षम करने के लिए पात्रता बॉक्स चेक करें",
    clickToUpload: "📁 प्रमाणपत्र अपलोड करने के लिए क्लिक करें (JPEG, PNG, PDF)",
    preview: "पूर्वावलोकन",
    originalName: "मूल नाम",
    size: "आकार",
    actions: "क्रियाएं",
    status: "स्थिति",
    downloadPDF: "PDF डाउनलोड करें",
    processing: "⏳ प्रसंस्करण...",
    compressing: "📄 संपीड़ित कर रहे हैं...",
    
    // User Form Page
    userProfileTitle: "👤 उपयोगकर्ता प्रोफ़ाइल फॉर्म",
    fullName: "पूरा नाम",
    aadharNumber: "आधार नंबर",
    mobileNumber: "मोबाइल नंबर",
    email: "ईमेल",
    address: "पता",
    saveProfile: "प्रोफ़ाइल सहेजें",
    clearForm: "फॉर्म साफ़ करें",
    userFormNote: "ℹ️ नोट: बेहतर वर्कफ़्लो के लिए प्रमाणपत्र प्रकार और पोर्टल चयन को अपलोड पृष्ठ पर ले जाया गया है।",
    
    // History Page
    historyTitle: "📜 अपलोड इतिहास",
    fileName: "फ़ाइल नाम",
    type: "प्रकार",
    date: "तारीख",
    noHistory: "अभी तक कोई अपलोड इतिहास नहीं",
    startUploading: "उन्हें यहां देखने के लिए फ़ाइलें अपलोड करना शुरू करें",
    clearHistory: "🗑️ इतिहास साफ़ करें",
    
    // About Page
    aboutTitle: "ℹ️ पोस्टऑफिस सर्टईज़ के बारे में",
    projectOverview: "🎯 परियोजना अवलोकन",
    problemStatement: "❓ समस्या विवरण",
    keyFeatures: "✨ मुख्य विशेषताएं",
    targetUsers: "🎯 लक्षित उपयोगकर्ता",
    validationRules: "📋 फ़ाइल सत्यापन नियम",
    techStack: "🛠️ प्रौद्योगिकी स्टैक",
    futureEnhancements: "🚀 भविष्य की वृद्धि",
    mission: "💡 मिशन",
  }
};

// Get current language
function getCurrentLanguage() {
  return localStorage.getItem("selectedLanguage") || "en";
}

// Set language
function setLanguage(lang) {
  localStorage.setItem("selectedLanguage", lang);
  applyTranslations(lang);
}

// Apply translations to page
function applyTranslations(lang) {
  const t = translations[lang] || translations["en"];
  
  // Translate all elements with data-translate
  document.querySelectorAll("[data-translate]").forEach((el) => {
    const key = el.getAttribute("data-translate");
    if (t[key]) {
      el.textContent = t[key];
    }
  });
  
  // Translate placeholders
  document.querySelectorAll("[data-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-placeholder");
    if (t[key]) {
      el.placeholder = t[key];
    }
  });
  
  // Update language selector if exists
  const langSelect = document.getElementById("languageSelect");
  if (langSelect) {
    langSelect.value = lang;
  }
}

// Get translation by key
function getTranslation(key) {
  const lang = getCurrentLanguage();
  return translations[lang][key] || translations["en"][key] || key;
}

// Export for use in other scripts
window.translate = {
  get: getTranslation,
  setLanguage: setLanguage,
  getCurrentLanguage: getCurrentLanguage
};

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  const currentLang = getCurrentLanguage();
  applyTranslations(currentLang);
  
  const languageSelect = document.getElementById("languageSelect");
  if (languageSelect) {
    languageSelect.addEventListener("change", (e) => {
      setLanguage(e.target.value);
    });
  }
});
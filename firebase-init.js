/* EA Technic Garage — Ortak Firebase Yapılandırması (Auth + Firestore) */

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBqoYprRR_gFyzQ6_X6D501xSOpKIn5-OQ",
  authDomain: "ea-technic-garage.firebaseapp.com",
  projectId: "ea-technic-garage",
  storageBucket: "ea-technic-garage.firebasestorage.app",
  messagingSenderId: "923283990353",
  appId: "1:923283990353:web:23f24f60313b16c747d570",
  measurementId: "G-JETSX8KQ2E"
};

function translateFirebaseError(err) {
  const code = (err && err.code) || "";
  const msg = ((err && err.message) || "").toLowerCase();

  if (
    code === "auth/invalid-credential" ||
    code === "auth/wrong-password" ||
    code === "auth/user-not-found" ||
    code === "auth/invalid-login-credentials" ||
    msg.includes("invalid-credential") ||
    msg.includes("wrong-password")
  ) {
    return "E-posta adresi veya şifre hatalı. Lütfen kontrol edip tekrar deneyin.";
  }
  if (code === "auth/email-already-in-use") {
    return "Bu e-posta adresi ile daha önce kayıt olunmuş. Giriş yapmayı deneyin.";
  }
  if (code === "auth/weak-password") {
    return "Şifreniz çok zayıf. Lütfen en az 6 karakterli bir şifre belirleyin.";
  }
  if (code === "auth/invalid-email") {
    return "Lütfen geçerli bir e-posta adresi girin.";
  }
  if (code === "auth/too-many-requests") {
    return "Çok fazla deneme yaptınız. Lütfen birkaç dakika bekleyip tekrar deneyin.";
  }
  if (
    code === "auth/operation-not-allowed" ||
    code === "auth/configuration-not-found" ||
    msg.includes("configuration_not_found")
  ) {
    return "E-posta/Şifre girişi Firebase panelinde henüz açılmamış. Firebase → Güvenlik → Authentication → Başlayın → E-posta/Şifre bölümünden etkinleştirin.";
  }
  if (code === "auth/network-request-failed") {
    return "İnternet bağlantısı kurulamadı. Lütfen bağlantınızı kontrol edin.";
  }
  return "İşlem sırasında bir hata oluştu. Lütfen bilgilerinizi kontrol edip tekrar deneyin.";
}

(function initFirebase() {
  if (!window.firebase) {
    window.eaFirebase = { auth: null, db: null, translateFirebaseError };
    return;
  }
  if (!window.firebase.apps.length) {
    window.firebase.initializeApp(FIREBASE_CONFIG);
  }
  const auth = window.firebase.auth();
  auth.languageCode = "tr";
  const db = window.firebase.firestore();

  window.eaFirebase = {
    auth,
    db,
    translateFirebaseError
  };
})();

import "./style.css";

// Effet de la barre de navigation au défilement
const nav = document.querySelector("nav");
window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    nav.classList.add("py-2", "shadow-md");
    nav.classList.remove("py-0");
  } else {
    nav.classList.remove("py-2", "shadow-md");
    nav.classList.add("py-0");
  }
});

// Micro-interactions flottantes sur les boutons
document.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "translateY(-2px)";
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translateY(0)";
  });
});

// --- Simulation du formulaire de connexion (démonstration uniquement) ---
const loginForm = document.getElementById("login-form");
const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-password");
const loginError = document.getElementById("login-error");
const loginErrorText = document.getElementById("login-error-text");
const loginSuccess = document.getElementById("login-success");
const loginSubmit = document.getElementById("login-submit");
const googleSignInBtn = document.getElementById("google-signin-btn");

function hideLoginMessages() {
  loginError?.classList.add("hidden");
  loginSuccess?.classList.add("hidden");
}

function showLoginError(message) {
  if (!loginError || !loginErrorText) return;
  loginErrorText.textContent = message;
  loginError.classList.remove("hidden");
  loginSuccess?.classList.add("hidden");
}

function showLoginSuccess(message) {
  if (!loginSuccess) return;
  loginSuccess.textContent = message;
  loginSuccess.classList.remove("hidden");
  loginError?.classList.add("hidden");
}

function setSubmitLoading(isLoading) {
  if (!loginSubmit) return;
  loginSubmit.disabled = isLoading;
  loginSubmit.textContent = isLoading ? "Connexion en cours..." : "Se connecter";
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    hideLoginMessages();

    const email = loginEmail?.value.trim() ?? "";
    const password = loginPassword?.value.trim() ?? "";

    if (!email || !password) {
      showLoginError("Veuillez renseigner votre e-mail et votre mot de passe.");
      return;
    }

    setSubmitLoading(true);

    // Simulation d'un appel réseau : ceci est une maquette d'interaction,
    // aucune authentification réelle n'est effectuée.
    setTimeout(() => {
      setSubmitLoading(false);
      showLoginSuccess("Connexion réussie ! Redirection vers votre tableau de bord...");
      loginForm.reset();
    }, 1200);
  });
}

if (googleSignInBtn) {
  googleSignInBtn.addEventListener("click", () => {
    hideLoginMessages();
    const originalContent = googleSignInBtn.innerHTML;
    googleSignInBtn.disabled = true;
    googleSignInBtn.querySelector("span").textContent = "Connexion en cours...";

    setTimeout(() => {
      googleSignInBtn.disabled = false;
      googleSignInBtn.innerHTML = originalContent;
      showLoginSuccess("Connexion avec Google réussie ! Redirection...");
    }, 1200);
  });
}

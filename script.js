// XP BUTT — Supabase browser connection.
// Publishable key is designed for frontend use. Never put a service_role/secret key here.
const SUPABASE_URL = "https://ljzztepqucuhpctfyqtr.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_qHym_iB7sauKpmLDOa3b-g_r8mnhYOE";

const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
const $ = (id) => document.getElementById(id);

function showMessage(message, isError = false) {
  $("message").textContent = message;
  $("message").style.color = isError ? "#ff8585" : "#ffcf66";
}
function switchTab(tab) {
  const login = tab === "login";
  $("login-form").hidden = !login;
  $("signup-form").hidden = login;
  $("show-login").classList.toggle("active", login);
  $("show-signup").classList.toggle("active", !login);
  showMessage("");
}
$("show-login").addEventListener("click", () => switchTab("login"));
$("show-signup").addEventListener("click", () => switchTab("signup"));

$("signup-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  showMessage("اکاؤنٹ بنایا جا رہا ہے...");
  const name = $("signup-name").value.trim();
  const username = $("signup-username").value.trim().toLowerCase();
  const email = $("signup-email").value.trim();
  const phone = $("signup-phone").value.trim();
  const password = $("signup-password").value;

  if (!/^[a-z0-9_]{3,24}$/.test(username)) {
    showMessage("یوزرنیم میں صرف چھوٹے انگریزی حروف، نمبر اور _ استعمال کریں۔", true);
    return;
  }

  const { data, error } = await client.auth.signUp({
    email,
    password,
    options: { data: { full_name: name, username, phone } }
  });

  if (error) {
    showMessage(error.message, true);
    return;
  }
  if (data.session) {
    showMessage("اکاؤنٹ بن گیا۔ خوش آمدید!");
    await loadProfile(data.user);
  } else {
    showMessage("اکاؤنٹ کی درخواست بن گئی۔ اگر ای میل تصدیق آن ہے تو اپنے ای میل کا Inbox چیک کریں۔");
  }
});

$("login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  showMessage("لاگ اِن ہو رہا ہے...");
  const { data, error } = await client.auth.signInWithPassword({
    email: $("login-email").value.trim(),
    password: $("login-password").value
  });
  if (error) {
    showMessage(error.message, true);
    return;
  }
  await loadProfile(data.user);
});

async function loadProfile(user) {
  $("auth-panel").hidden = true;
  $("user-panel").hidden = false;
  const meta = user.user_metadata || {};
  $("welcome").textContent = `خوش آمدید، ${meta.full_name || meta.username || "Player"}!`;
  $("profile-username").textContent = meta.username || "—";
  $("profile-email").textContent = user.email || "—";
}

$("logout").addEventListener("click", async () => {
  const { error } = await client.auth.signOut();
  if (error) {
    showMessage(error.message, true);
    return;
  }
  $("user-panel").hidden = true;
  $("auth-panel").hidden = false;
  $("login-form").reset();
  $("signup-form").reset();
  switchTab("login");
  showMessage("آپ لاگ آؤٹ ہو گئے ہیں۔");
});

(async function restoreSession() {
  const { data, error } = await client.auth.getSession();
  if (error) showMessage(error.message, true);
  if (data.session?.user) await loadProfile(data.session.user);
})();

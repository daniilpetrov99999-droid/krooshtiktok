const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); try { tg.setHeaderColor("#090910"); tg.setBackgroundColor("#090910"); } catch(e) {} }

const screens = [...document.querySelectorAll(".screen")];
document.querySelectorAll(".nav").forEach(btn => btn.addEventListener("click", () => {
  const name = btn.dataset.screen;
  screens.forEach(s => s.classList.toggle("active", s.id === name));
  document.querySelectorAll(".nav").forEach(n => n.classList.toggle("active", n === btn));
  if (tg?.HapticFeedback) tg.HapticFeedback.selectionChanged();
}));

document.querySelectorAll(".like").forEach(btn => btn.addEventListener("click", () => {
  const liked = btn.classList.toggle("liked");
  btn.firstChild.textContent = liked ? "♥" : "♡";
  if (tg?.HapticFeedback) tg.HapticFeedback.impactOccurred("light");
}));
document.querySelectorAll(".comment").forEach(btn => btn.addEventListener("click", () => alert("Комментарии подключим вместе с серверной частью.")));
document.querySelectorAll(".share").forEach(btn => btn.addEventListener("click", async () => {
  const shareData = {title:"KROOSHTIKTOK", text:"Смотри KROOSHTIKTOK!"};
  if (navigator.share) { try { await navigator.share(shareData); } catch(e) {} }
  else if (tg?.openTelegramLink) tg.openTelegramLink("https://t.me/share/url?url=&text=Смотри%20KROOSHTIKTOK");
  else alert("Поделиться можно после публикации приложения.");
}));

const picker = document.getElementById("videoPicker");
const preview = document.getElementById("preview");
const publish = document.getElementById("publishBtn");
let selectedVideo = null;
picker.addEventListener("change", () => {
  selectedVideo = picker.files?.[0] || null;
  if (!selectedVideo) return;
  preview.src = URL.createObjectURL(selectedVideo);
  preview.hidden = false;
  publish.disabled = false;
});
publish.addEventListener("click", () => {
  if (!selectedVideo) return;
  alert("Предпросмотр готов! Для публикации ролика в общей ленте нужно подключить сервер и хранилище видео.");
});

const modal = document.getElementById("profileModal");
document.getElementById("editProfile").onclick = () => modal.classList.add("open");
document.getElementById("cancelEdit").onclick = () => modal.classList.remove("open");
document.getElementById("saveEdit").onclick = () => {
  const name = document.getElementById("nameInput").value.trim();
  const handle = document.getElementById("handleInput").value.trim().replace(/^@/,"");
  if (name) document.getElementById("profileName").textContent = name;
  if (handle) document.getElementById("profileHandle").textContent = "@"+handle;
  modal.classList.remove("open");
};
document.querySelectorAll(".style-card").forEach(btn => btn.addEventListener("click", () => {
  const el = document.getElementById("profileHandle");
  el.className = "muted";
  el.classList.add("handle-"+btn.dataset.style);
  if (tg?.HapticFeedback) tg.HapticFeedback.selectionChanged();
}));
const user = tg?.initDataUnsafe?.user;
if (user) {
  document.getElementById("profileName").textContent = [user.first_name,user.last_name].filter(Boolean).join(" ") || "Пользователь";
  document.getElementById("profileHandle").textContent = user.username ? "@"+user.username : "@kroosh_user";
  if (user.photo_url) {
    const avatar = document.getElementById("avatar");
    avatar.textContent = "";
    avatar.style.backgroundImage = `url("${user.photo_url}")`;
    avatar.style.backgroundSize = "cover";
  }
}
document.getElementById("soundBtn").onclick = () => alert("Звук появится при подключении настоящих видео.");

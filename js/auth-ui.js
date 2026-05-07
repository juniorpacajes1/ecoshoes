import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

const isHtmlFolder = window.location.pathname.includes('/html/');
const basePath = isHtmlFolder ? './' : './html/';

// Create the UI elements for the navbar
const createAuthUI = async (user) => {
  // Find the container where the cart is
  const navRight = document.querySelector('nav .flex.items-center.space-x-5');
  if (!navRight) return;

  // Remove existing auth UI if any
  const existingAuthUI = document.getElementById('auth-ui-container');
  if (existingAuthUI) existingAuthUI.remove();

  const authContainer = document.createElement('div');
  authContainer.id = 'auth-ui-container';
  authContainer.className = 'flex items-center space-x-4';

  if (user) {
    // Check role in Firestore
    let isAdmin = false;
    try {
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists() && userDoc.data().role === 'admin') {
        isAdmin = true;
      }
    } catch (e) {
      console.error("Error fetching user role", e);
    }

    let adminLink = isAdmin ? `<a href="${basePath}admin.html" class="text-xs font-bold uppercase tracking-widest text-[#b38057] hover:text-[#1f3e33]">Admin Panel</a>` : '';

    authContainer.innerHTML = `
      ${adminLink}
      <span class="text-xs font-bold text-gray-700 hidden sm:inline">Hola, ${user.displayName || 'Usuario'}</span>
      <button id="logoutBtn" class="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-red-500 transition-colors">Salir</button>
    `;

    navRight.insertBefore(authContainer, navRight.firstChild);

    document.getElementById('logoutBtn').addEventListener('click', () => {
      signOut(auth).then(() => {
        window.location.reload();
      });
    });

  } else {
    // Not logged in
    // Only show login button if we aren't already on login/register pages
    if (!window.location.pathname.includes('login.html') && !window.location.pathname.includes('registro.html')) {
      authContainer.innerHTML = `
        <a href="${basePath}login.html" class="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-[#1f3e33] transition-colors flex items-center gap-1">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
          <span class="hidden sm:inline">Ingresar</span>
        </a>
      `;
      navRight.insertBefore(authContainer, navRight.firstChild);
    }
  }
};

// Listen to auth state
onAuthStateChanged(auth, (user) => {
  createAuthUI(user);
});

import { auth, db } from './firebase-config.js';
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import * as firestore from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

const isHtmlFolder = window.location.pathname.includes('/html/');
const basePath = isHtmlFolder ? './' : './html/';

// Create toast if it doesn't exist
function mostrarToast(mensaje) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "fixed bottom-5 right-5 bg-[#1f3e33] text-white px-6 py-3 rounded-xl shadow-2xl font-bold uppercase text-xs tracking-widest z-[100] transition-opacity duration-300 opacity-0 pointer-events-none";
    document.body.appendChild(toast);
  }
  toast.innerText = mensaje;
  toast.classList.remove('opacity-0');
  setTimeout(() => {
    toast.classList.add('opacity-0');
  }, 3000);
}

// Function to attach to window
window.agregarAlCarrito = async function (id, nombre, precio, imagen, marca, qty = 1, size) {
  console.log("agregarAlCarrito called with:", { id, nombre, qty, size });
  const user = auth.currentUser;
  
  if (!user) {
    console.warn("No user logged in, redirecting...");
    alert("Debes iniciar sesión para añadir productos al carrito.");
    window.location.href = isHtmlFolder ? 'login.html' : 'html/login.html';
    return;
  }

  if (!size) {
    console.warn("No size selected");
    alert("Por favor selecciona una talla.");
    return;
  }

  try {
    const cartItemId = `${user.uid}_${id}_${size}`;
    console.log("Target cart item ID:", cartItemId);
    const cartRef = firestore.doc(db, "carts", cartItemId);
    
    const cartDoc = await firestore.getDoc(cartRef);

    if (cartDoc.exists()) {
      console.log("Item exists, incrementing quantity...");
      await firestore.updateDoc(cartRef, {
        cantidad: firestore.increment(qty)
      });
    } else {
      console.log("Item is new, creating document...");
      await firestore.setDoc(cartRef, {
        userId: user.uid,
        productId: id,
        cantidad: qty,
        size: size,
        addedAt: firestore.serverTimestamp()
      });
    }

    console.log("Successfully added to Firestore");
    mostrarToast(`¡${qty} x ${nombre} (Talla ${size}) añadido a tu carrito!`);
  } catch (error) {
    console.error("CRITICAL ERROR in agregarAlCarrito:", error);
    alert("Hubo un problema al añadir el producto: " + error.message);
  }
};

// Listen to cart changes to update the navbar counter
onAuthStateChanged(auth, (user) => {
  if (user) {
    const cartCollection = firestore.collection(db, "carts");
    const q = firestore.query(cartCollection, firestore.where("userId", "==", user.uid));
    firestore.onSnapshot(q, (snapshot) => {
      let totalItems = 0;
      snapshot.forEach(doc => {
        totalItems += doc.data().cantidad;
      });
      
      // Update all possible cart counters
      const counters = document.querySelectorAll('#cart-count, .cart-counter');
      counters.forEach(counter => {
        counter.textContent = totalItems;
      });
    });
  } else {
    const counters = document.querySelectorAll('#cart-count, .cart-counter');
    counters.forEach(counter => {
      counter.textContent = '0';
    });
  }
});

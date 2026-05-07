const createFooter = () => {
  const isHtmlFolder = window.location.pathname.includes('/html/');
  const basePath = isHtmlFolder ? './' : './html/';
  const rootPath = isHtmlFolder ? '../' : './';

  const footerHTML = `
    <footer class="font-sans">
      <div class="bg-[#f5f2eb] py-8 px-6">
        <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <h3 class="text-[#1a3a32] font-bold text-lg leading-tight text-center md:text-left uppercase">
            Recibe nuestras ofertas y<br />novedades exclusivas
          </h3>
          <div class="flex w-full md:w-auto gap-0">
            <input
              type="email"
              placeholder="Ingresa tu correo electrónico"
              class="w-full md:w-[400px] px-4 py-3 border border-gray-400 focus:outline-none text-black"
            />
            <button class="bg-[#b0825b] text-white px-8 py-3 font-semibold hover:bg-[#966d4a] transition-colors">
              Registrarse
            </button>
          </div>
        </div>
      </div>

      <div class="bg-[#1a3a32] text-white py-12 px-6">
        <div class="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
          <div class="flex justify-center md:justify-start">
            <a href="${rootPath}index.html" class="bg-white w-40 h-24 flex items-center justify-center rounded-xl overflow-hidden hover:opacity-90 transition-opacity">
              <img src="${rootPath}img/econsole logo.png" alt="Logo" class="w-24 h-auto object-contain" />
             </a>
          </div>

          <div>
            <h4 class="font-bold mb-4 uppercase text-sm tracking-wider text-[#b38057]">Sobre Nosotros</h4>
            <ul class="space-y-2 text-gray-300 text-sm font-medium">
              <li><a href="${basePath}quienes_somos.html" class="hover:text-white transition-colors">Quienes somos</a></li>
              <li><a href="${basePath}sucursales.html" class="hover:text-white transition-colors">Sucursales</a></li>
              <li><a href="${basePath}empleo.html" class="hover:text-white transition-colors">Trabaja en Econsole</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold mb-4 uppercase text-sm tracking-wider text-[#b38057]">Ayuda</h4>
            <ul class="space-y-2 text-gray-300 text-sm font-medium">
              <li><a href="${basePath}guia_tallas.html" class="hover:text-white transition-colors">Guía de Tallas</a></li>
              <li><a href="${basePath}faq.html" class="hover:text-white transition-colors">Preguntas frecuentes</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold mb-4 uppercase text-sm tracking-wider text-[#b38057]">Marcas</h4>
            <ul class="space-y-1 text-gray-300 text-sm font-medium">
              <li><a href="${basePath}tienda.html" class="hover:text-white transition-colors">Tienda Oficial</a></li>
              <li><a href="${basePath}tienda.html?brand=adidas" class="hover:text-white transition-colors">Adidas</a></li>
              <li><a href="${basePath}tienda.html?brand=nike" class="hover:text-white transition-colors">Nike</a></li>
              <li><a href="${basePath}tienda.html?brand=new%20balance" class="hover:text-white transition-colors">New Balance</a></li>
              <li><a href="${basePath}tienda.html?brand=converse" class="hover:text-white transition-colors">Converse</a></li>
              <li><a href="${basePath}tienda.html?brand=reebok" class="hover:text-white transition-colors">Reebok</a></li>
              <li><a href="${basePath}tienda.html?brand=puma" class="hover:text-white transition-colors">Puma</a></li>
              <li><a href="${basePath}tienda.html?brand=under%20armour" class="hover:text-white transition-colors">Under Armour</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold mb-4 uppercase text-sm tracking-wider text-[#b38057]">Términos y Condiciones</h4>
            <ul class="space-y-2 text-gray-300 text-sm font-medium mb-6">
              <li><a href="${basePath}terminos.html" class="hover:text-white transition-colors leading-relaxed block">Términos y Condiciones Generales de Venta</a></li>
            </ul>
            <h4 class="font-bold mb-4 uppercase text-sm tracking-wider text-[#b38057]">Conecta con Nosotros</h4>
            <div class="flex gap-4">
              <a href="#" class="text-2xl hover:text-[#b38057] transition-colors">
                <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </a>
              <a href="#" class="text-2xl hover:text-[#b38057] transition-colors">
                <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-[#12251e] text-gray-400 py-6 text-center text-xs font-medium uppercase tracking-widest">
        &copy; Econsole 2026. Todos los derechos reservados. Santa Cruz - Bolivia.
      </div>

      <!-- Bottom Navigation Bar (Mobile Only) -->
      <div class="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-gray-100 z-[100] flex justify-around items-center h-16 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
          <a href="${rootPath}index.html" class="flex flex-col items-center text-[#1f3e33] transition-all hover:scale-110">
              <span class="text-xl">🏠</span>
              <span class="text-[9px] font-black uppercase tracking-tighter mt-1">Inicio</span>
          </a>
          <a href="${basePath}tienda.html" class="flex flex-col items-center text-gray-400 hover:text-[#1f3e33] transition-all hover:scale-110">
              <span class="text-xl">👟</span>
              <span class="text-[9px] font-bold uppercase tracking-tighter mt-1">Tienda</span>
          </a>
          <a href="${basePath}carrito.html" class="flex flex-col items-center text-gray-400 hover:text-[#1f3e33] relative transition-all hover:scale-110">
              <span class="text-xl">🛒</span>
              <span class="cart-counter absolute top-0 -right-2 bg-[#b38057] text-white text-[8px] rounded-full w-4 h-4 flex items-center justify-center font-bold">0</span>
              <span class="text-[9px] font-bold uppercase tracking-tighter mt-1">Carrito</span>
          </a>
          <a href="${basePath}login.html" class="flex flex-col items-center text-gray-400 hover:text-[#1f3e33] transition-all hover:scale-110">
              <span class="text-xl">👤</span>
              <span class="text-[9px] font-bold uppercase tracking-tighter mt-1">Perfil</span>
          </a>
      </div>
    </footer>
  `;

  document.body.insertAdjacentHTML("beforeend", footerHTML);

  // Inject Auth UI script
  if (!document.getElementById('auth-ui-script')) {
    const authScript = document.createElement('script');
    authScript.id = 'auth-ui-script';
    authScript.type = 'module';
    authScript.src = isHtmlFolder ? '../js/auth-ui.js' : './js/auth-ui.js';
    document.body.appendChild(authScript);
  }

  // Inject Cart Logic script
  if (!document.getElementById('cart-logic-script')) {
    const cartScript = document.createElement('script');
    cartScript.id = 'cart-logic-script';
    cartScript.type = 'module';
    cartScript.src = isHtmlFolder ? '../js/cart.js' : './js/cart.js';
    document.body.appendChild(cartScript);
  }

  // Add mobile padding to body
  document.body.classList.add('pb-16', 'md:pb-0');
};

document.addEventListener("DOMContentLoaded", createFooter);

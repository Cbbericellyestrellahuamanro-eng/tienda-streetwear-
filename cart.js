// Lógica básica del carrito
const CART_KEY='tienda_cart_v1';
function loadCart(){const r=localStorage.getItem(CART_KEY);return r?JSON.parse(r):[];}
function saveCart(c){localStorage.setItem(CART_KEY,JSON.stringify(c));updateCartCountUI(c);}
function addToCart(id,q=1){const c=loadCart();const i=c.find(x=>x.id===id);i?i.qty+=q:c.push({id,qty:q});saveCart(c);}
function updateQty(id,q){let c=loadCart();c=c.map(i=>i.id===id?{...i,qty:Math.max(1,q)}:i);saveCart(c);}
function removeFromCart(id){let c=loadCart();c=c.filter(i=>i.id!==id);saveCart(c);}
function clearCart(){localStorage.removeItem(CART_KEY);updateCartCountUI([]);}
function calculateTotals(){const c=loadCart();const items=c.map(ci=>{const p=PRODUCTS.find(x=>x.id===ci.id);return{...p,qty:ci.qty,lineTotal:p.price*ci.qty};});const subtotal=items.reduce((s,it)=>s+it.lineTotal,0);const shipping=subtotal>60?0:5;const tax=subtotal*0.12;const total=+(subtotal+shipping+tax).toFixed(2);return{items,subtotal:+subtotal.toFixed(2),shipping,tax:+tax.toFixed(2),total};}
function updateCartCountUI(c){const el=document.getElementById('cart-count');if(!el)return;const qty=c.reduce((s,i)=>s+i.qty,0);el.textContent=qty;}
window.cartAPI={loadCart,saveCart,addToCart,updateQty,removeFromCart,clearCart,calculateTotals,updateCartCountUI};
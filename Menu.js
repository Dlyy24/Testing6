let cart = [];

/* ================= NAVBAR ================= */

/* ================= NAVBAR ================= */
const menuIcon = document.getElementById("menu-icon");
const menu = document.getElementById("menu");

menuIcon.addEventListener("click",(e)=>{
  e.stopPropagation();
  menuIcon.classList.toggle("active");
  menu.classList.toggle("active");
});

document.addEventListener("click",(e)=>{
  if(!menu.contains(e.target) && !menuIcon.contains(e.target)){
    menu.classList.remove("active");
    menuIcon.classList.remove("active");
  }
});


/* ================= CARD ================= */

document.querySelectorAll(".card").forEach(card=>{

  const plus = card.querySelector(".plus");
  const minus = card.querySelector(".minus");

  plus.onclick = ()=>{

    let productName = card.dataset.name;

    const variantSelect =
    card.querySelector("select.variant");

    if(variantSelect){

      productName +=
      " - " + variantSelect.value;

    }

    tambah(
      productName,
      parseInt(card.dataset.price),
      card
    );

    syncCardQty();

  };

  minus.onclick = ()=>{

    let productName = card.dataset.name;

    const variantSelect =
    card.querySelector("select.variant");

    if(variantSelect){

      productName +=
      " - " + variantSelect.value;

    }

    kurang(productName);

    syncCardQty();

  };

});

/* ================= TAMBAH ================= */

function tambah(name, price, card){

  let item =
  cart.find(i => i.name === name);

  if(item){

    item.qty++;

  }

  else{

    cart.push({
      name:name,
      price:price,
      qty:1
    });

  }

  renderCart();
  renderCheckout();

  if(card){

    animate(card);

  }

}

/* ================= KURANG ================= */

function kurang(name){

  let item =
  cart.find(i => i.name === name);

  if(item){

    item.qty--;

    if(item.qty <= 0){

      cart =
      cart.filter(i => i.name !== name);

    }

  }

  renderCart();
  renderCheckout();

}

/* ================= RENDER CART ================= */

function renderCart(){

  let box =
  document.getElementById("cart-items");

  let totalEl =
  document.getElementById("total");

  let total = 0;

  box.innerHTML = "";

  cart.forEach(i=>{

    let sub =
    i.qty * i.price;

    total += sub;

    box.innerHTML += `

      <div class="cart-item">

        <span>
          ${i.name} x${i.qty}
        </span>

        <span>
          Rp${sub}
        </span>

      </div>

    `;

  });

  totalEl.innerText =
  "Rp" + total;

  document.getElementById("cart-count")
  .innerText = cart.length;

}

/* ================= TOGGLE POPUP ================= */

function toggleCart(){

  let pop =
  document.getElementById("cart-popup");

  pop.style.display =
  pop.style.display === "flex"
  ? "none"
  : "flex";

  renderCheckout();

}

/* ================= RENDER CHECKOUT ================= */

function renderCheckout(){

  let box =
  document.getElementById("checkout-items");

  if(!box) return;

  box.innerHTML = "";

  let total = 0;

  cart.forEach((i,index)=>{

    let sub =
    i.qty * i.price;

    total += sub;

    box.innerHTML += `
    
      <div class="checkout-item">

        <div class="checkout-info">

          <strong>
            ${i.name}
          </strong>

          <p>
            Rp${i.price} x ${i.qty}
          </p>

        </div>

        <div class="checkout-qty">

          <button
          onclick="checkoutKurang(${index})">
          -
          </button>

          <span>
            ${i.qty}
          </span>

          <button
          onclick="checkoutTambah(${index})">
          +
          </button>

        </div>

      </div>
    
    `;

  });

  /* TOTAL CHECKOUT */

box.innerHTML += `

  <div class="checkout-total">

    <h3>Total Pesanan</h3>

    <h2>Rp${total}</h2>

  </div>

`;
}

/* ================= CHECKOUT TAMBAH ================= */

function checkoutTambah(index){

  cart[index].qty++;

  renderCart();
  renderCheckout();
  syncCardQty();

}

/* ================= CHECKOUT KURANG ================= */

function checkoutKurang(index){

  cart[index].qty--;

  if(cart[index].qty <= 0){

    cart.splice(index,1);

  }

  renderCart();
  renderCheckout();
  syncCardQty();

}

/* ================= SYNC CARD QTY ================= */

function syncCardQty(){

  document.querySelectorAll(".card")
  .forEach(card=>{

    const qtyEl =
    card.querySelector(".qty");

    let productName =
    card.dataset.name;

    const variantSelect =
    card.querySelector("select.variant");

    if(variantSelect){

      productName +=
      " - " + variantSelect.value;

    }

    const item =
    cart.find(i => i.name === productName);

    qtyEl.innerText =
    item ? item.qty : 0;

  });

}

/* ================= KIRIM WA ================= */
function kirimWA(){

  if(cart.length === 0){

    alert("Keranjang kosong!");
    return;

  }

  let nama =
  document.getElementById("nama").value;

  let hp =
  document.getElementById("hp").value;

  let alamat =
  document.getElementById("alamat").value;

  let metode =
  document.getElementById("metode").value;

  if(!nama || !hp || !alamat){

    alert("Lengkapi data dulu!");
    return;

  }

  let total = 0;

 let msg =
`✿･ﾟ DaintyDrops Order ･ﾟ✿

Hai kak,
Aku mau order handmade dessert soap dari DaintyDrops nih~

━━━━━━━━━━━━━━
DATA PEMESAN
━━━━━━━━━━━━━━

Nama : ${nama}
No HP : ${hp}
Alamat :
${alamat}

━━━━━━━━━━━━━━
PESANAN AKU
━━━━━━━━━━━━━━

`;

cart.forEach(i=>{

  let sub =
  i.qty * i.price;

  total += sub;

  msg +=
`• ${i.name}
Qty : ${i.qty}
Subtotal : Rp${sub}

`;

});

msg +=
`━━━━━━━━━━━━━━
TOTAL BELANJA
Rp${total}
━━━━━━━━━━━━━━

`;

if(metode.toLowerCase() === "qris"){

  msg +=
`Metode Pembayaran : QRIS

Silakan scan QR berikut ya kak

https://drive.google.com/uc?export=view&id=1i2Aph3ey07OK5NeclVjsDo2jHJFhAaUs

`;

}

else if(
  metode.toLowerCase() === "transfer"
){

  msg +=
`Metode Pembayaran : Transfer Bank

Bank : BCA
No Rek : 1234567890
Atas Nama : Fadly

`;

}

msg +=
`Terima kasih sudah order di DaintyDrops ✿

Pesanan handmade soap kakak akan segera diproses ya~
Mohon tunggu konfirmasi selanjutnya dan jangan lupa kabarin setelah pembayaran.`;
  
  window.open(

    `https://wa.me/62895331381091?text=${encodeURIComponent(msg)}`,

    "_blank"

  );

}
/* ================= FIX BUTTON WA ================= */

document.addEventListener(
  "DOMContentLoaded",
  ()=>{

    const btn =
    document.getElementById("btn-wa");

    if(btn){

      btn.addEventListener(
        "click",
        kirimWA
      );

    }

  }
);

/* ================= SEARCH ================= */

document.getElementById("search")
.addEventListener("input",function(){

  let key =
  this.value.toLowerCase();

  document.querySelectorAll(".card")
  .forEach(c=>{

    c.style.display =
    c.innerText
    .toLowerCase()
    .includes(key)
    ? "block"
    : "none";

  });

});

/* ================= VARIANT ================= */

document.querySelectorAll(".variant")
.forEach(select=>{

  select.addEventListener(
    "change",
    function(){

      const selectedOption =
      this.options[this.selectedIndex];

      const imgSrc =
      selectedOption.getAttribute("data-img");

      const card =
      this.closest(".card");

      const img =
      card.querySelector(".product-img");

      img.classList.add("fade-out");

      setTimeout(()=>{

        img.src = imgSrc;

        img.classList.remove("fade-out");

        img.classList.add("fade-in");

        setTimeout(()=>{

          img.classList.remove("fade-in");

        },300);

      },200);

      syncCardQty();

    }
  );

});

/* ================= ANIMASI ================= */

function animate(card){

  const cartIcon =
  document.querySelector(".cart-icon");

  const clone =
  card.cloneNode(true);

  let r1 =
  card.getBoundingClientRect();

  let r2 =
  cartIcon.getBoundingClientRect();

  clone.style.position = "fixed";

  clone.style.top =
  r1.top + "px";

  clone.style.left =
  r1.left + "px";

  clone.style.width = "100px";

  clone.style.transition = "0.7s";

  clone.style.zIndex = "9999";

  document.body.appendChild(clone);

  setTimeout(()=>{

    clone.style.top =
    r2.top + "px";

    clone.style.left =
    r2.left + "px";

    clone.style.opacity = "0";

    clone.style.transform =
    "scale(0.1)";

  },10);

  setTimeout(()=>{

    clone.remove();

  },700);

}

/* ================= AUTO SYNC ================= */

syncCardQty();
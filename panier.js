// Panier
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Historique
let history = JSON.parse(localStorage.getItem("history")) || [];

// Elements HTML
const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");
const panel = document.getElementById("cartPanel");
const cartBtn = document.getElementById("cartBtn");
const checkoutBtn = document.getElementById("checkout");
const historyDiv = document.getElementById("history");
const cartCount = document.getElementById("cartCount");


// Ouvrir / Fermer le panier
if(cartBtn){

    cartBtn.addEventListener("click",()=>{

        panel.classList.toggle("open");

    });

}


// Ajouter au panier
document.addEventListener("click",function(e){

    if(!e.target.classList.contains("add-cart")) return;

    const card = e.target.closest(".product");

    const name = card.dataset.name;
    const price = parseFloat(card.dataset.price);

    cart.push({
        name:name,
        price:price
    });

    localStorage.setItem("cart",JSON.stringify(cart));

    updateCart();

});


// Affichage du panier
function updateCart(){

    if(!cartItems || !total) return;

    cartItems.innerHTML = "";

    let sum = 0;

    cart.forEach((item,index)=>{

        sum += item.price;

        cartItems.innerHTML += `

        <div class="cart-item">

            <span>${item.name}</span>

            <strong>${item.price} MAD</strong>

        </div>

        `;

    });

    total.textContent = sum + " MAD";

    if(cartCount){

        cartCount.textContent = cart.length;

    }

}


// Affichage historique


   function updateHistory(){

    if(!historyDiv) return;

    historyDiv.innerHTML = "";

    history.forEach((commande,index)=>{

        let produits = "";

        commande.items.forEach(item=>{

            produits += `
            ${item.name} - ${item.price} MAD<br>
            `;

        });

        historyDiv.innerHTML += `

        <div class="history-item">

            <label>
                <input type="checkbox"
                       class="select-history"
                       value="${index}">
                Sélectionner
            </label>

            <br><br>

            <h4>Commande ${index+1}</h4>

            ${produits}

            <br>

            <strong>Total : ${commande.total} MAD</strong>

        </div>

        `;

    });

}


document.addEventListener("click", function(e){

    if(!e.target.classList.contains("delete-history")) return;

    const index = e.target.dataset.index;

    history.splice(index, 1);

    localStorage.setItem("history", JSON.stringify(history));

    updateHistory();

});

// Commander
if(checkoutBtn){

    checkoutBtn.addEventListener("click",()=>{

        if(cart.length === 0){

            alert("Votre panier est vide !");
            return;

        }

        let somme = 0;

        cart.forEach(item=>{

            somme += item.price;

        });

        history.push({

            items:[...cart],
            total:somme

        });

        localStorage.setItem("history",JSON.stringify(history));

        cart = [];

        localStorage.setItem("cart",JSON.stringify(cart));

        updateCart();
        updateHistory();

        alert("Commande enregistrée !");

    });

}

const deleteBtn = document.getElementById("deleteHistory");

if(deleteBtn){

    deleteBtn.addEventListener("click", function(){

        const selected = document.querySelectorAll(".select-history:checked");

        const indexes = [];

        selected.forEach(item=>{

            indexes.push(parseInt(item.value));

        });

        indexes.sort((a,b)=>b-a);

        indexes.forEach(i=>{

            history.splice(i,1);

        });

        localStorage.setItem("history", JSON.stringify(history));

        updateHistory();

    });

}
// Chargement initial
updateCart();
updateHistory();
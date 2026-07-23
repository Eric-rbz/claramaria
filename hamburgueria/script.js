const menu = document.getElementById("menu")
const cartBtn = document.getElementById("cart-btn")
const cartModal = document.getElementById("cart-modal")
const cartItemsConteiner = document.getElementById("cart-items")
const cartTotal = document.getElementById("cart-total")
const checkoutBtn = document.getElementById("checkout-btn")
const closeModalBtn= document.getElementById("closed-modal-btn")
const cartCounter= document.getElementById("cart-count")
const addressImput= document.getElementById("address")
const addressWarn= document.getElementById("address-warn")

let cart = []; 

// Abrir modal carrinho
cartBtn.addEventListener("click", function() {
    updateCartModal();
    cartModal.style.display = "flex"
})

//Fechar modal clicando fora

cartModal.addEventListener("click", function(event) {
    if (event.target === cartModal) {
        cartModal.style.display = "none"
    }
})

// Botão fechar

closeModalBtn.addEventListener("click", function() {
    cartModal.style.display = "none"
})

//Puxar dados

menu.addEventListener("click", function (event) {
    let parentButton = event.target.closest(".add-to-cart-btn")

if (parentButton){
const name = parentButton.getAttribute("data-name")
const price = parseFloat(parentButton.getAttribute("data-price"))
addToCart (name, price)
}
})

//Add ao carrinho

function addToCart(name, price) {
    const existingItems = cart.find(item => item.name === name )
   
     //se o item ja existir

    if(existingItems){
        existingItems.quantity +=1;
    }else{
        cart.push({
        name,
        price,
        quantity: 1,
    })

}
   
    updateCartModal()

}
  //atualizar carrinho
  function updateCartModal(){
    cartItemsConteiner.innerHTML = "";
    let total = 0;

        cart.forEach(item => {
            const cartItemElement = document.createElement("div");
            cartItemElement.innerHTML = `
        <div class= "flex items-center justify-between"> 
            <div> 
            <p class= "font-medium"> ${item.name}</p>
            <p>Qtd: ${item.quantity}</p>
            <p class= "font-medium mt-2">R$ ${item.price.toFixed(2)}</p>
            </div>  
        
            <button class = "remove-btn" data-name = ${item.name}>
                Remover
                </button>
                
                </div>
                `
                //adicionar item ao carrinho
                const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
              
                addToCartButtons.forEach(button => {
                  button.addEventListener("click", () => {
                    const productId = button.getAttribute("data-product-id");
                    cartItems.push({ id: productId });
                    updateCartCount();
                  });
                });

                
                total += item.price * item.quantity;



            cartItemsConteiner.appendChild(cartItemElement)
        })

        cartTotal.textContent = total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });


        cartCounter.innerHTML = cart.length;

  }

  // função de remover

    cartItemsConteiner.addEventListener("click", function(event){
        if (event.target.classList.contains("remove-btn"))
        {
            const name = event.target.getAttribute("data-name")
            
            
            removerItemCart(name);
        }
    });

    function removerItemCart(name){
        const index = cart.findIndex(item => item.name === name);
        if (index !== -1){
            const item = cart[index];
        }
    }



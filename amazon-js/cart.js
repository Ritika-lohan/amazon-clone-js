let Subtotal = document.getElementById('subtotal')
let shoppingCart1 = document.getElementById('shopping_cart1')

let basket = JSON.parse(localStorage.getItem('data')) || []
let calculateA = () => {
  let cartIcon = document.getElementById('cart_count')
  cartIcon.innerHTML = basket.length
}

let generate_Cart_item = () => {
  if (basket.length !== 0) {

    return (shoppingCart1.innerHTML = basket.map((y) => {

      let { id, title, name, price, img, item } = y;

      return `
    <div class='cart_item d-flex' >
    <div class="cart_item_img">
    <img src='${img}' alt='' />
    </div>
    <div class='cart_text'>
    <div class='n d-flex '>
    <p>${name}</p>
    <p>₹${price}</p>
    </div>
    <button class='rmv_btn' onclick= "remove_from_cart(${id})" >Remove</button>
    </div>
    </div>
    `
    })
    )
  }
}
generate_Cart_item()
calculateA()

let remove_from_cart = (id) => {
 
    basket = basket.filter((x) => x.id != id)
    localStorage.setItem('data',JSON.stringify(basket))
    calculateA()
    generate_Cart_item()

}

let Total_amount = () => {
    let total_amount = 0
    basket.map((item) => {
        total_amount += item.item * item.price
    })
    Subtotal.innerHTML=`
    <div class="checkout_area">
     <h2>Subtotal : ${total_amount} </h2>
     <button class='update' onclick="window.location.reload()">Update</button>
     <button class='Checkout'>Proceed to buy</button>
    </div>
    `
}
Total_amount()
const products = [
  {
    "id": 1,
    "title": "Bacca Bucci",
    "name": "Men Lace Up Sneaker Shoes",
    "price": 1199,
    "img": "box10.jpg"
  },
  {
    "id": 2,
    "title": "Bacca Bucci",
    "name": "Men Lace Up Basketball Shoes",
    "price": 1499,
    "img": "box11.jpg"
  },
  {
    "id": 3,
    "title": "Nike",
    "name": "Men Running Shoes",
    "price": 3264,
    "img": "box14.webp"
  },
  {
    "id": 4,
    "title": "ASIAN",
    "name": "Men's MEXICO-11 Casual Sneaker...",
    "price": 799,
    "img": "box12.webp"
  },
  {
    "id": 5,
    "title": "ASIAN",
    "name": "Men's Wonder-13 Sports Running Shoes…",
    "price": 599,
    "img": "box13.webp"
  },
  {
    "id": 6,
    "title": "adidas",
    "name": "Women Lace Up Running Shoes",
    "price": 2013,
    "img": "box15.jpg"
  },
];

let basket = JSON.parse(localStorage.getItem('data')) || [];
const shop = document.getElementById("shop");

let generateShop = () => {
  shop.innerHTML = products.map((x) => {
    let { id, title, name, price, img } = x

    return `
<div class="col-xl-4 col-lg-4 col-md-4 col-sm-4 col-4">
                        <div class="card product" id=${id}>
                        <img class="card-img-top" src="${img}" alt="Card image">
                        <div class="card-body">
                            <h4 class="card-title">${title}</h4>
                            <p class="card-text">${name}</p>
                            <p class="price">₹ ${price}</p>
                            <div class="icon"><img src="icon.png" alt=""></div>

                            <button type="button" class="btn btn-primary"  data-bs-toggle="modal" data-bs-target="#myModal${id}">Add to cart</button>
                        </div>
                    </div>
</div>


`
  })
}
generateShop()


let myModal = document.getElementById("Modal")
let modal = () => { 
   myModal.innerHTML = products.map((z) => {
    let { id, title, name, price, img } = z

  return `
  <div class="modal" id="myModal${id}">
  <div class="modal-dialog">
    <div class="modal-content">

    
      <div class="modal-header">
        <h4 class="modal-title"></h4>
        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
      </div>

      
      <div class="modal-body">
        <div class="row mo">
            <div class="col-4">
        <div class="productimage"><img src="${img}" alt=""></div>
        </div>
        <div class="col-8">
        <div class="productname">${title}</div>
        <div class="namee">${name}</div>
        <a href="#" style="text-decoration: none;">See all item details</a>
        </div>
        </div>
        <div class="row dal">
            <div class="col-4"></div>
            <div class="col-8">
        <form>
            <label for="size">Size:</label>
             <select id="size" name="lang">
                                <option value="eng">5 UK (39 EU)</option>
                                <option value="es">6 UK (40 EU)</option>
                                <option value="ar">7 UK (41 EU)</option>
                                <option value="de">8 UK (42 EU)</option>
                                <option value="9">9 UK (43 EU)</option>
                                <option value="10">10 UK (44 EU)</option>
                                <option value="11">11 UK (45 EU)</option>
                            </select>
        </form>
        <div class="price pt-3">₹${price}</div>
        </div>
        </div>
      </div>

    
      <div class="modal-footer">
        <button type="button" class="btn btn-danger" data-bs-dismiss="modal">Cancle</button>
        <button type="button" class="btn btn-danger" onclick ="add_to_cart('${id}', '${title}', '${name}', '${price}', '${img}'); window.location.reload();" data-bs-dismiss="modal">Add to Cart</button>
         
      </div>

    </div>
  </div>
</div> 
`
})
}
modal()

let add_to_cart = (id, title, name, price, img) => {
  basket.push({
    id: id,
    item: 1,
    title: title,
    name: name,
    price: price,
    img: img
  })
  localStorage.setItem('data', JSON.stringify(basket))
}

let calculate = () => {
  let cart_icon = document.getElementById('cart_count')
  let cart_count = basket.length

  cart_icon.innerHTML = cart_count
}
calculate()



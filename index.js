import{menuArray} from '/data.js'
import{orderArray} from '/data.js'

let savedOrders = JSON.parse(localStorage.getItem('orderArray'))

if (savedOrders){
  orderArray.splice(0, orderArray.length, ...savedOrders)
}


function renderMenu(){

let itemHtml = ``
menuArray.forEach(function(item, index){
 
itemHtml += ` <div class="menu" data-index="${index}">
              <div class="item-graphic"> ${item.emoji}</div>
            <div class="item-info">
              <h2 class="item-title"> ${item.name} </h2>
              <p class="item-description">${item.ingredients.join(", ")}  </p>
              <p class="item-price">$${item.price} </p>
            </div>
            <button class="add-to-cart">+</button>
        </div>`

})
return document.getElementById('items').innerHTML = itemHtml

}
renderMenu()


let  red =``
document.getElementById('items').addEventListener('click', function(e){
 if(e.target.classList.contains('add-to-cart')){
  let menuItem = e.target.closest('.menu')
  let index = menuItem.dataset.index
  orderArray.push(menuArray[index])
localStorage.setItem('orderArray', JSON.stringify(orderArray))
  renderOrder()
 }
})

   
function renderOrder(){

let  red = ``
  orderArray.forEach(function(orderedItem){
     red +=  `
                      <div class="selected-items-container">
                      <p class="selected-item" >${orderedItem.name}
                      <button class="remove-item-btn"> remove</button>
                      <span id="order-price"> $${orderedItem.price}</span>
                      </p>
                      </div>`
  
                      })
              
            let totalPrice = orderArray.reduce(function(total, item) {
        return total + item.price }, 0)
     
          document.getElementById('order').innerHTML =
          `<div class="order-header"> 
                 <h2 class="order-title">Your Order</h2>
                </div>
                  ${red}

                      <div class="order-footer-container">
                        <p class="selected-item" >TotalPrice: 
                        <span id="total-order-price"> ${totalPrice}</span>
                        </p>
                        <button class="complete-order-btn" id='order-btn'> Complete order</button>
                      </div>
                      </div>`

document.querySelectorAll('.remove-item-btn').forEach(function(button, index){
 button.addEventListener('click', function(e){
   let selectedItem = e.target.closest('.selected-items-container')
  selectedItem.remove()
  localStorage.clear()
  console.log(e.target)
 })
})
 }
 renderOrder()

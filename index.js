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
            <button class="add-to-cart" id="add-to-cart">+</button>
        </div>`

})
return document.getElementById('items').innerHTML = itemHtml

}
renderMenu()


let  red =``
document.getElementById('items').addEventListener('click', function(e){
 if(e.target.classList.contains('add-to-cart')){
  e.target.style.backgroundColor = '#0a4932'
  let menuItem = e.target.closest('.menu')
  let index = menuItem.dataset.index
  orderArray.push(menuArray[index])
localStorage.setItem('orderArray', JSON.stringify(orderArray))
  renderOrder()
 }
})
 document.addEventListener('click', function(e) {
   if (e.target.id === 'add-to-cart') {
    document.getElementById('order-btn').disabled = false
        console.log('Pay button clicked!')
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
                        <span id="total-order-price"> $${totalPrice}</span>
                        </p>
                        <button class="complete-order-btn" id='order-btn' disabled> Complete order</button>
                      </div>
                      </div>`
                      document.getElementById('order-btn').addEventListener('click', function(){
                        document.getElementById('payment-section').style.display = 'block'
                        document.querySelectorAll('.add-to-cart').forEach(function(button){
                        button.style.backgroundColor = '#8B8B8B'
                        })
                      })
                       document.getElementById('payment-section').addEventListener('submit', function(e){
                        e.preventDefault()
                        document.getElementById('order-complete').style.display = 'block'
                         document.getElementById('payment-section').style.display = 'none'
                       })
document.querySelectorAll('.remove-item-btn').forEach(function(button, index){
 button.addEventListener('click', function(e){
 orderArray.splice(index, 1)
 localStorage.setItem('orderArray', JSON.stringify(orderArray))
  renderOrder()
 })
})
 }
 renderOrder()

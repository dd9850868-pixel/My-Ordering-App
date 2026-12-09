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
       document.getElementById('order-complete').style.display = 'none'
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

    let red = ``

    orderArray.forEach(function(orderedItem, index){
        red += `
            <div class="selected-items-container">
                <p class="selected-item">
                    ${orderedItem.name}
                    <button class="remove-item-btn" data-index="${index}">remove</button>
                    <span id="order-price">$${orderedItem.price}</span>
                </p>
            </div>`
    })

    let totalPrice = orderArray.reduce(function(total, item) {
        return total + item.price
    }, 0)

    document.getElementById('order').innerHTML = `
        <div class="order-header">
            <h2 class="order-title">Your Order</h2>
        </div>

        ${red}

        <div class="order-footer-container">
            <p class="selected-item">
                TotalPrice:
                <span id="total-order-price">$${totalPrice}</span>
            </p>

            <button class="complete-order-btn" id="order-btn"
                ${orderArray.length === 0 ? 'disabled' : ''}>
                Complete order
            </button>
        </div>
    `
}


// Handle Complete order and Remove buttons
document.getElementById('order').addEventListener('click', function(e){

    if(e.target.id === 'order-btn'){

        document.getElementById('payment-section').style.display = 'block'

        document.querySelectorAll('.add-to-cart').forEach(function(button){
            button.style.backgroundColor = '#8B8B8B'
        })
    }

    else if(e.target.classList.contains('remove-item-btn')){

        let index = Number(e.target.dataset.index)

        orderArray.splice(index, 1)

        localStorage.setItem('orderArray', JSON.stringify(orderArray))

        document.getElementById('payment-section').style.display = 'none'

        renderOrder()
    }
})


// Handle payment submission
document.getElementById('payment-section').addEventListener('submit', function(e){

    e.preventDefault()

    document.getElementById('order-complete').style.display = 'block'

    document.getElementById('payment-section').style.display = 'none'

    document.getElementById('card-number').value = ''
    document.getElementById('card-CVV').value = ''
    document.getElementById('card-name').value = ''

    orderArray.length = 0

    localStorage.setItem('orderArray', JSON.stringify(orderArray))

    renderOrder()
})

renderOrder()

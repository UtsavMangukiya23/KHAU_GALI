
let openShopping = document.querySelector('.shopping');
let closeShopping = document.querySelector('.closeShopping');
let list = document.querySelector('.list');
let listCard = document.querySelector('.listCard');
let body = document.querySelector('body');
let total = document.querySelector('.total');
let quantity = document.querySelector('.quantity');

openShopping.addEventListener('click', ()=>{
    body.classList.add('active');
})
closeShopping.addEventListener('click', ()=>{
    body.classList.remove('active');
})

let products = [
    {
        id: 1,
        name: 'McDonalds '   , 
        image: 'https://b.zmtcdn.com/data/pictures/8/18923998/889cc0764456e37b48a35ebed898845d_featured_v2.jpg',
        price: 120
    },
    {
        id: 2,
        name: 'Royal Burgers',
        image: 'https://images.pexels.com/photos/2454533/pexels-photo-2454533.jpeg?auto=compress&cs=tinysrgb&w=600',
        price: 199
    },
    {
        id: 3,
        name: 'Burger Crown',
        image: 'https://images.pexels.com/photos/3219483/pexels-photo-3219483.jpeg?auto=compress&cs=tinysrgb&w=600',
        price: 220
    },
    {
        id: 4,
        name: 'Burger King',
        image: 'https://b.zmtcdn.com/data/pictures/chains/9/3800929/08c9ca1fa6ab9ac6aeafe2f4dcda1600_featured_v2.jpg',
        price: 129
    },
    {
        id: 5,
        name: 'Royal Bite Burgers',
        image: 'https://images.pexels.com/photos/3023476/pexels-photo-3023476.jpeg?auto=compress&cs=tinysrgb&w=600',
        price: 320
    },
    {
        id: 6,
        name: 'Burger Kingdom',
        image: 'https://images.pexels.com/photos/551991/pexels-photo-551991.jpeg?auto=compress&cs=tinysrgb&w=600',
        price: 120
    }
    // },
    // {
    //     id: 7,
    //     name: 'PRODUCT NAME 6',
    //     image: 'https://b.zmtcdn.com/data/pictures/3/19990243/37750871991fc4a1dfb8c9013cab2498_o2_featured_v2.jpg',
    //     price: 120
    // },
    // {
    //     id: 8,
    //     name: 'PRODUCT NAME 6',
    //     image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=600  ',
    //     price: 120
    // },
    // {
    //     id: 9,
    //     name: 'PRODUCT NAME 6',
    //     image: 'https://images.pexels.com/photos/14705210/pexels-photo-14705210.jpeg?auto=compress&cs=tinysrgb&w=600',
    //     price: 120
    // },
    // {
    //     id: 10,
    //     name: 'La Mensa',
    //     image: 'https://b.zmtcdn.com/data/pictures/9/20708439/25faac4d564d6af7d77ad7d7c3115c41_featured_v2.jpg',
    //     price: 179
    // },
    // {
    //     id: 11,
    //     name: 'Bharkadevi IceCream',
    //     image: 'https://b.zmtcdn.com/data/pictures/6/19165366/abe4a87fd7f138a6cc3862c05f4f646f_featured_v2.jpg',
    //     price: 149
    // },
    // {
    //     id: 12,
    //     name: 'Dosa Charcoal',
    //     image: 'https://b.zmtcdn.com/data/pictures/6/20961496/1aff53d93d40622eb324f1f8f8003bad_featured_v2.jpg',
    //     price: 169
    // },
    // {
    //     id: 13,
    //     name: 'Juice Shot',
    //     image: 'https://images.pexels.com/photos/158053/fresh-orange-juice-squeezed-refreshing-citrus-158053.jpeg?auto=compress&cs=tinysrgb&w=600',
    //     price: 69
    // },
    // {
    //     id: 14,
    //     name: 'PRODUCT NAME 6',
    //     image: 'https://media.istockphoto.com/id/1066434508/photo/grilled-sandwich-with-nuggets.jpg?s=612x612&w=0&k=20&c=JUEMOXrzVnA58zZOC1E042YXYL5W4xOxAmsKRtg_wQc=',
    //     price: 99
    // },
    // {
    //     id: 15,
    //     name: '24 Carats Mithai Magic',
    //     image: 'https://b.zmtcdn.com/data/pictures/chains/9/3800419/8b2b2893b1d55d282fd966811a77351d_featured_v2.jpg',
    //     price: 299
    // }
];
let listCards  = [];
function initApp(){
    products.forEach((value, key) =>{
        let newDiv = document.createElement('div');
        newDiv.classList.add('item');
        newDiv.innerHTML = `
            <img src="${value.image}">
            <div class="title">${value.name}</div>
            <div class="price">${value.price.toLocaleString()}</div>
            <button onclick="addToCard(${key})">Add To Card</button>`;
        list.appendChild(newDiv);
    })
}
initApp();
function addToCard(key){
    if(listCards[key] == null){
        // copy product form list to list card
        listCards[key] = JSON.parse(JSON.stringify(products[key]));
        listCards[key].quantity = 1;
    }
    reloadCard();
}
function reloadCard(){
    listCard.innerHTML = '';
    let count = 0;
    let totalPrice = 0;
    listCards.forEach((value, key)=>{
        totalPrice = totalPrice + value.price;
        count = count + value.quantity;
        if(value != null){
            let newDiv = document.createElement('li');
            newDiv.innerHTML = `
                <div><img src="${value.image}"/></div>
                <div>${value.name}</div>
                <div>${value.price.toLocaleString()}</div>
                <div>
                    <button onclick="changeQuantity(${key}, ${value.quantity - 1})">-</button>
                    <div class="count">${value.quantity}</div>
                    <button onclick="changeQuantity(${key}, ${value.quantity + 1})">+</button>
                </div>`;
                listCard.appendChild(newDiv);
        }
    })
    total.innerText = totalPrice.toLocaleString();
    quantity.innerText = count;
}
function changeQuantity(key, quantity){
    if(quantity == 0){
        delete listCards[key];
    }else{
        listCards[key].quantity = quantity;
        listCards[key].price = quantity * products[key].price;
    }
    reloadCard();
}
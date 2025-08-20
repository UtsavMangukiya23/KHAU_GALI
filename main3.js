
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
        name: 'Amul Ice Cream',
        image: 'https://media.istockphoto.com/id/476824780/photo/honey-toast.jpg?s=612x612&w=0&k=20&c=x6m0XPabffAHKtO-sDo1J9BeHetr8kqEpzMgYg5nKTs=',
        price: 350
    },
    {
        id: 2,
        name: 'Sheetal Ice Cream',
        image: 'https://media.istockphoto.com/id/157606519/photo/multi-flavor-ice-cream.jpg?s=612x612&w=0&k=20&c=WLvl4SLwCvfBCN_H6OFURA498m3qtcoiTCdiTwx00FA=',
        price: 400
    },
    {
        id: 3,
        name: 'Yogi Ice Cream',
        image: 'https://media.istockphoto.com/id/534761319/photo/cup-of-ice-cream-on-white.jpg?s=612x612&w=0&k=20&c=N1txCSPMQnQtYUDCk_La_1hnjM5auZMwnkSzLyIoNZM=',
        price: 399
    },
    {
        id: 4,
        name: 'Havemor',
        image: 'https://media.istockphoto.com/id/489078466/photo/chocolate-cupcake-with-chocolate-frosting-on-the-table.jpg?s=612x612&w=0&k=20&c=Q4n0qQQjNpICU45NQFK1Z4ffQNkTZNCAV_dQYHJl3is=',
        price: 299
    },
    {
        id: 5,
        name: 'Hocco',
        image: 'https://media.istockphoto.com/id/1317247077/photo/chocolate-and-vanilla-ice-cream-balls-on-a-black-background.jpg?s=612x612&w=0&k=20&c=OC486qVar-8JrVWkj-hTQe4Pe6RhEsgf5xyxUzXixlc=',
        price: 600
    },
    {
        id: 6,
        name: 'Arun Ice Cream',
        image: 'https://media.istockphoto.com/id/1520375147/photo/tartlet-with-macaroons-whipped-cream-and-raspberry-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=V3T7GubA4Yw18_DLFy_rZxKdSgn9Qx7bAAMbUhvSjB8=',
        price: 250
    }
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
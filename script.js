let currentSide = "T";

let cart = [];

function saveCart(){

    localStorage.setItem(
        "cs2_cart",
        JSON.stringify(cart)
    );
}

function loadCart(){

    const saved =
    localStorage.getItem("cs2_cart");

    if(saved){

        cart = JSON.parse(saved);

        updateCart();
    }
}



const loadouts = {

    T: {

        equipment: [

            {
                name:"Kevlar Vest",
                price:650,
                image:"kevlar.webp"
            },

            {
                name:"Kevlar + Helmet",
                price:1000,
                image:"kevlar + helmet.webp"
            },

            {
                name:"Zeus x27",
                price:200,
                image:"zeus.webp"
            }

        ],

        pistols: [

            {
                name:"Glock-18",
                price:200,
                image:"glock.webp"
            },

            {
                name:"Dual Berettas",
                price:300,
                image:"dual.webp"
            },

            {
                name:"P250",
                price:300,
                image:"p250.webp"
            },

            {
                name:"Tec-9",
                price:500,
                image:"tec.webp"
            },

            {
                name:"Desert Eagle",
                price:700,
                image:"deagle.webp"
            }

        ],

        mid: [

            {
                name:"MAC-10",
                price:1050,
                image:"mac.webp"
            },

            {
                name:"MP7",
                price:1500,
                image:"mp7.webp"
            },

            {
                name:"Nova",
                price:1050,
                image:"nova.webp"
            },

            {
                name:"P90",
                price:2350,
                image:"p90.webp"
            },

            {
                name:"Negev",
                price:1700,
                image:"negev.webp"
            }

        ],

        rifles: [

            {
                name:"Galil AR",
                price:1800,
                image:"galil.webp"
            },

            {
                name:"AK-47",
                price:2700,
                image:"ak47.webp"
            },

            {
                name:"SSG 08",
                price:1700,
                image:"ssg.webp"
            },

            {
                name:"SG 553",
                price:3000,
                image:"sg.webp"
            },

            {
                name:"AWP",
                price:4750,
                image:"awp.webp"
            }
            

        ],

        grenades: [

            {
                name:"Світло-шумова",
                price:200,
                image:"flash.webp"
            },

            {
                name:"Смоук",
                price:300,
                image:"smoke.webp"
            },

            {
                name:"Хає",
                price:300,
                image:"he.webp"
            },

            {
                name:"Молотов",
                price:400,
                image:"molotov.webp"
            },

            {
                name:"Декой",
                price:50,
                image:"flash.webp"
            }

        ]
    },

    CT: {

        equipment: [

            {
                name:"Kevlar Vest",
                price:650,
                image:"kevlar.webp"
            },

            {
                name:"Kevlar + Helmet",
                price:1000,
                image:"kevlar + helmet.webp"
            },

            {
                name:"Defuse Kit",
                price:400,
                image:"def.webp"
            },

            {
                name:"Zeus x27",
                price:200,
                image:"zeus.webp"
            }

        ],

        pistols: [

            {
                name:"USP-S",
                price:200,
                image:"usp.webp"
            },

            {
                name:"Dual Berettas",
                price:300,
                image:"dual.webp"
            },

            {
                name:"P250",
                price:300,
                image:"p250.webp"
            },

            {
                name:"Five-SeveN",
                price:500,
                image:"fs.webp"
            },

            {
                name:"Desert Eagle",
                price:700,
                image:"deagle.webp"
            }

        ],

        mid: [

            {
                name:"MP9",
                price:1250,
                image:"mp9.webp"
            },

            {
                name:"MP7",
                price:1500,
                image:"mp7.webp"
            },

            {
                name:"Nova",
                price:1050,
                image:"nova.webp"
            },

            {
                name:"P90",
                price:2350,
                image:"p90.webp"
            },

            {
                name:"Negev",
                price:1700,
                image:"negev.webp"
            }

        ],

        rifles: [

            {
                name:"FAMAS",
                price:2050,
                image:"famas.webp"
            },

            {
                name:"M4A1-S",
                price:2900,
                image:"m4s.webp"
            },

            {
                name:"SSG 08",
                price:1700,
                image:"ssg.webp"
            },

            {
                name:"m4a4",
                price:3300,
                image:"m4a4.webp"
            },

            {
                name:"AWP",
                price:4750,
                image:"awp.webp"
            }

        ],

        grenades: [

            {
                name:"Світло-шумова",
                price:200,
                image:"flash.webp"
            },

            {
                name:"Смоук",
                price:300,
                image:"smoke.webp"
            },

            {
                name:"Хає",
                price:300,
                image:"he.webp"
            },

            {
                name:"Вогняна граната",
                price:600,
                image:"moly.webp"
            },

            {
                name:"Декой",
                price:50,
                image:"flash.webp"
            }

        ]
    }
};

function selectSide(side){

    currentSide = side;

    document
    .getElementById("sideSelection")
    .classList.remove("active");

    renderMenu();

    if(side === "CT"){

        document.body.classList.remove("t-side");

        document.body.classList.add("ct-side");

    }else{

        document.body.classList.remove("ct-side");

        document.body.classList.add("t-side");
    }
}


function renderMenu(){

    renderColumn(
        "equipmentColumn",
        loadouts[currentSide].equipment
    );

    renderColumn(
        "pistolsColumn",
        loadouts[currentSide].pistols
    );

    renderColumn(
        "midColumn",
        loadouts[currentSide].mid
    );

    renderColumn(
        "riflesColumn",
        loadouts[currentSide].rifles
    );

    renderColumn(
        "grenadesColumn",
        loadouts[currentSide].grenades
    );
}



function renderColumn(id,data){

    const column =
    document.getElementById(id);

    column.innerHTML = "";

    data.forEach(item=>{

        const slot =
        document.createElement("div");

        slot.className =
        "weapon-slot";

        slot.innerHTML = `

            <img src="${item.image}">

            <span>${item.name}</span>

            <b>$${item.price}</b>

        `;

        slot.onclick = ()=>{

            addToCart(
                item.name,
                item.price
            );
        };

        column.appendChild(slot);
    });
}



function addToCart(name,price){

    cart.push({
        name,
        price
    });

    updateCart();

    saveCart();
}


function updateCart(){

    document
    .getElementById("cartCount")
    .textContent = cart.length;
}



document
.getElementById("cartBtn")
.onclick = ()=>{
    const modal =
    document.getElementById("cartModal");
    const items =
    document.getElementById("cartItems");
    items.innerHTML = "";
    let total = 0;

    cart.forEach(item=>{
        total += item.price;
        items.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <b>$${item.price}</b>
            </div>
        `;
    });

    items.innerHTML += `
        <div class="cart-item total">
            <strong>TOTAL</strong>
            <strong>$${total}</strong>
        </div>
    `;
    modal.classList.add("active");
};

document
.getElementById("cartModal")
.onclick = (e)=>{
    if(e.target.id === "cartModal"){
        e.target.classList.remove("active");
    }
};

document
.getElementById("changeSide")
.onclick = ()=>{

    document
    .getElementById("sideSelection")
    .classList.add("active");
};


document
.getElementById("buyBtn")
.onclick = ()=>{

    showPurchasePopup();

    cart = [];

    saveCart();

    updateCart();

    document
    .getElementById("cartItems")
    .innerHTML = "";

    document
    .getElementById("cartModal")
    .classList.remove("active");
};

const popupImages = [

    "1p.gif",
    "2p.jpg",
    "3p.jpg",
    "4p.jpg",
    "5p.gif",
    "6p.gif",
    "7p.jpg",
    "8p.jpg",
    "9p.gif",
    "10p.gif"
];

const popupTexts = [


    "Купив скін , а не скіл...",

    "Ворог вже пише 'читер'.",

    "s1mple би оцінив цей закуп.",

    "Еко? Не чув про таке.",

    "Твій AWP вже ламає психіку супернику.",

    "Бомбу закладено тобі в штани.",

    "Твій закуп дорожчий за состав Falcons.",

    "Стільки купив, а aim все ще гімно.",

    "Навіть цей закуп не врятує твій K/D.",

    "Тепер ти офіційно готовий зливати."
];

function showPurchasePopup(){

    const popup =
    document.getElementById(
        "purchasePopup"
    );

    const content =
    popup.querySelector(
        ".purchase-content"
    );

    const text =
    document.getElementById(
        "purchaseText"
    );

    const randomImage =
    popupImages[
        Math.floor(
            Math.random()
            * popupImages.length
        )
    ];

    const randomText =
    popupTexts[
        Math.floor(
            Math.random()
            * popupTexts.length
        )
    ];

    content.style.backgroundImage =
    `url(${randomImage})`;

    text.textContent =
    randomText;

    popup.classList.add("active");

    setTimeout(()=>{

        popup.classList.remove(
            "active"
        );

    },5000);
}


loadCart();

renderMenu();
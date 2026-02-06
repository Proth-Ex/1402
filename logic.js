const card = document.querySelector(".card");
const button = document.querySelector(".buttons button");
const yes = document.querySelector("#yes");
const no = document.querySelector("#no");
const container = document.querySelector(".container");
const image = document.querySelector("#card-image");
const text = document.querySelector("#card-ques");
const image_style = document.querySelector("img");

let imageIndex = -1;
let msgIndex = -1;

const messages = ["Are you Sure?",
    "Pleaseeeee!!!", "Think again, pleaseee!!!",
    "Final Sure????", "Ill buy uh chocolates!!!", "Ill get uh Ear-rings????", "Stubborn!!!!"
];

const image_address = [
    "assets/tkthao219-bubududu.webp",
    "assets/sad.webp",
    "assets/cry.webp",
    "assets/bubu-dudu-sseeyall.webp"
]

const setPosition = () => {
    let maxX = container.clientWidth - button.offsetWidth;
    let maxY = container.clientHeight - button.offsetHeight;

    let x = Math.random() * maxX;
    let y = Math.random() * maxY;

    const dimensions = card.getBoundingClientRect();
    const dimYes = yes.getBoundingClientRect();
    const endpoints = {
        top: dimensions.top,
        left: dimensions.left,
        right: dimensions.right,
        bottom: dimensions.bottom
    };

    while ((x > endpoints.left && x < endpoints.right &&
        y > endpoints.top && y < endpoints.bottom) ||
        (x > dimYes.left-10 && y > dimYes.top-10 && x < dimYes.right && y < dimYes.bottom)
    ) {
        x = Math.random() * maxX;
        y = Math.random() * maxY;
    }

    return { x: x, y: y };
}

no.addEventListener("click", () => {
    let values = setPosition();
    let x = values['x'];
    let y = values['y']

    no.style.top = `${y}px`;
    no.style.left = `${x}px`;

    let iIndex = parseInt(Math.random() * (image_address.length));
    let mIndex = parseInt(Math.random() * (messages.length));

    while (imageIndex === iIndex && msgIndex === mIndex) {
        iIndex = parseInt(Math.random() * (image_address.length));
        mIndex = parseInt(Math.random() * (messages.length));
        
    }
    imageIndex = iIndex;
    msgIndex = mIndex;
    text.innerText = messages[mIndex];
    image.setAttribute("src",
        image_address[iIndex]);
})

yes.addEventListener("click", () => {
    no.style.display = "none";
    yes.style.display = "none";

    card.style.width = "65vw";
    card.style.height = "65vh";
    card.style.top = "50%";
    image_style.style.width = "50vw";
    image_style.style.height = "50vh";

    image.setAttribute("src", "assets/kiss_love.webp");
    text.innerText = "I knew it!!!! \n LOVEEE Uhhhh";
})

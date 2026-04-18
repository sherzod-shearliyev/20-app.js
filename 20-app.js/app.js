const content = document.querySelector(".content")

content.style.display ="flex";
content.style.alignItems = "center";
content.style.justifayContent = "center";
content.style.gap = "20px";

const card = document.createElement("div");

card.style.border= "1px solid #000";
card.style.padding="20px";
card.style.borderRadius = "4px";

const img = document.createElement('img');
img.setAttribute('src' , './twitter.svg');
img.setAttribute('with' , '100px');
img.setAttribute('height' , '100px');
img.style.display='block'
img.style.margin='0 auto'

card.appendChild(img)

content.appendChild(card);


const title = document.createElement("h2");
title.textContent = 'Twiter';
title.style.textTransform="uppercase"
title.style.textAlign="center"

card.appendChild(title)


const text = document.createElement ("p")
text.textContent = 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Corrupti, placeat.';
text.style.textAlign='center'
text.style.width='200px'

card.appendChild(text);


const button = document.createElement('button');
button.textContent="reade more"

button.style.width="100%"
button.style.display='block'
button.style.backgroundColor='#000'
button.style.color='#fff'
button.style.borderRadius='50px'
button.style.padding='5px 25px'
button.style.textTransform='uppercase'

card.appendChild(img);
card.appendChild(title);
card.appendChild(text);
card.appendChild(button);




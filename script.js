const cards = [
  {
    banner: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000",
    title: "Alpine Exploration",
    description: "Discover the hidden trails and breathtaking vistas of the northern mountain ranges."
  },
  {
    banner: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1000",
    title: "Coastal Serenity",
    description: "Experience the calming rhythm of the ocean waves and pristine sandy beaches."
  },
  {
    banner: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1000",
    title: "Deep Forest Retreat",
    description: "Immerse yourself in the lush greenery and ancient whispers of the redwood forests."
  },
  {
    banner: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000",
    title: "Summit Peak Challenge",
    description: "Push your limits with a high-altitude climb designed for experienced adventurers."
  }
];
var card=document.querySelector('#cards')
var btn=document.querySelector('#btn')

btn.addEventListener('click',()=>{
    cards.forEach((c,inx)=>{
        var divEle=document.createElement('div')
        divEle.classList.add('card')

        var imgEle=document.createElement('img')
        imgEle.src=c.banner

        var title=document.createElement('h3')
        title.innerHTML=c.title

        var desEle=document.createElement('p')
        desEle.innerHTML=c.description

        divEle.appendChild(imgEle)
        divEle.appendChild(title)
        divEle.appendChild(desEle)
        card.appendChild(divEle)
        
        
    })
})
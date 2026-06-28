

const views = [ 10, 50, 100, 500 , 1]
const prices = [ 8.00, 12.00, 16.00, 24.00, 36.00]
const slide = document.getElementById('slide');

const price = document.getElementById('result')
const view = document.getElementById('view')
let mood = 'monthly';

// price and pageview
slide.addEventListener('input' , function(){

   price.innerHTML = `$${prices[slide.value].toFixed(2)}`;

  if(views[slide.value] === 1){
      view.innerHTML = `${views[slide.value]}M`;
   }else{
    view.innerHTML = `${views[slide.value]}K`;
   }

})

//slider color
function updateSlider() {
  const percent = ((slide.value - slide.min) / (slide.max - slide.min)) * 100;
  slide.style.borderRadius = '15px'
  slide.style.background = `
    linear-gradient(
      to right,
      hsl(174, 77%, 80%) 0%,
      hsl(174, 77%, 80%) ${percent}%,
      #ccc ${percent}%,
      #ccc 100%
    )
  `;
}

slide.addEventListener("input", updateSlider);
updateSlider();


//toggle
const toggle_container = document.getElementById('switcher_container')
const toggle = document.getElementById('switcher') ;

toggle.addEventListener('change' , function(){
   
    if(toggle.checked){
        toggle_container.style.backgroundColor = 'hsl(174, 86%, 45%)';
        mood = 'yearly';
        price.innerHTML = `$${((prices[slide.value]) * 0.25).toFixed(2)}`;        
    }else{
        toggle_container.style.backgroundColor = 'hsl(223, 50%, 87%)';
        mood = 'monthly'
        price.innerHTML = `$${prices[slide.value].toFixed(2)}`;        
    }

})





if(window.innerWidth > 375){
  let inline_price = document.getElementById('inline_price')
  let inline_h2 = document.getElementById('inline_h2')
  let inline_container =document.getElementById('inline_container')
  let inline = document.createElement('div');
  inline.appendChild(inline_h2);
  inline.appendChild(inline_price);
  inline_container.appendChild(inline);



  inline.classList.add('inline')
}
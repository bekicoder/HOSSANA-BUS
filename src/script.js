
// 1️⃣ Define function to get city name from lat/lng

// counter increase


const counters=document.querySelectorAll(".counter")
let num1=1;
const intervalId1=setInterval(()=>{
  if(num1 >10){
    clearInterval(intervalId1)
  } else{
  
 counters[0].textContent=num1++;
  }
},200)

let num2=500;
const intervalId2=setInterval(()=>{
  if(num2 >1190){
    clearInterval(intervalId2)
  } else{
  
 counters[1].textContent=num2++;
  }
},0.2)

let num3=1900;
const intervalId3=setInterval(()=>{
  if(num3 >2578){
    clearInterval(intervalId3)
  } else{
  
 counters[2].textContent=num3++;
  }
},0.2)


let num4=50;
const intervalId4=setInterval(()=>{
  if(num4 >178){
    clearInterval(intervalId4)
  } else{
  
 counters[3].textContent=num4++;
  }
},20)

// humbergur logic

const humbergur=document.getElementById('humbergur')
const open=document.getElementById('open')
const close=document.getElementById('close')
const canvas=document.getElementById('offcanvas')

humbergur.addEventListener('click',()=>{
 open.classList.toggle('hidden')
 close.classList.toggle('hidden')
 canvas.classList.toggle('hidden')
})

// search bar style

document.addEventListener('DOMContentLoaded', () => {
  const searchbar = document.getElementById('search');
  const wellcome = document.getElementById('wellcome');

  searchbar.addEventListener('focus', () => {
    wellcome.style.display = 'none';
  });

  searchbar.addEventListener('blur', () => {
    wellcome.style.display = 'block';
  });
});

// serach owner
const value = document.getElementById('search')
const searchclick=document.querySelector('.clicksearch')
 const searchbtn=document.querySelector('.searchbtn')
 searchclick.addEventListener('click',async ()=>{
 const searched_value=value.value.toLowerCase().trim()
  const request=await fetch('/search_owner',{
    method:"Post",
    headers:{'Content-Type':'text/plain'},
    body:searched_value
  })
  const response=await request.json()
  if(response.state==='not-found'){
   // document.getElementById('search_result').textContent='No result found'
   
  }else(
    window.location.href=`/owners.html?holder=${encodeURIComponent(JSON.stringify(response))}`
    
    )
 })

// show suggestions for search owners
value.addEventListener('keyup',async ()=>{
  
const container=document.getElementById('suggestions')
container.textContent=''
const letter=value.value.toLowerCase().trim()
if(letter===''){
  container.textContent=''
  container.style.display='none'
  return;
}else{
  container.style.display="block"
}
const response=await fetch(`/suggestions?letter=${encodeURIComponent(letter)}`)
const data=await response.json()

if(data.exist===false){
  container.textContent='No result found'
}else{

data.message.forEach((suggestion) => {
  const li = document.createElement('li');
  const a = document.createElement('a');
  li.classList.add('border-b-[1px]', 'border-white');
  const word=suggestion.orgname
  const content = word[0].toUpperCase() + word.slice(1).toLowerCase();
  li.textContent=content
  a.appendChild(li) 
  a.setAttribute('href',`/owners.html?holder=${encodeURIComponent(JSON.stringify(suggestion))}`)
  // use the current suggestion
  
  container.appendChild(a);
});

}

})

// intersection animationn 
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(".animate"); // Correct selector

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("translate-y-32", "opacity-0");
        entry.target.classList.add(
          "opacity-100",
          "translate-y-0",
          "transition",
          "duration-[800ms]"
        );

        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: "0px",
    threshold: 0.5
  });

  targets.forEach(target => observer.observe(target));
});
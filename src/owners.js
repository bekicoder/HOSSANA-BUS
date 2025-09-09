const params =new URLSearchParams(window.location.search)
const holder=params.get('holder')
const objholder=JSON.parse(holder)
const {fname,lname,orgname} =objholder
document.querySelector('html').setAttribute('id',orgname)
const brandName=orgname[0].toUpperCase()+orgname.slice(1).toLowerCase()
document.querySelector('.brand').textContent=brandName
const id=document.querySelector("html").getAttribute('id')
alert('wellcome to '+id)
//replace comments link
document.getElementById('see_comment').setAttribute('href',`/coments.html?owner=${orgname}`)
// replace form action route 
document.getElementById('order-form').setAttribute('action',`/${orgname}/orders`)
// message action link replace

document.getElementById('message-form').setAttribute('action',`/${orgname}/comments`)









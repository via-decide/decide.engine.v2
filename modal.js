const modal=document.getElementById("modal")
modal.addEventListener("click",(e)=>{
if(e.target===modal){
closeModal()
}
})
const routes={
"tools/alchemist":"/tools/alchemist/index.html",
"tools/prompt-alchemy":"/tools/prompt-alchemy/index.html",
"games/hexwars":"/games/hexwars/index.html",
"commerce/ondc":"/commerce/ondc/index.html",
"blog":"/blog/index.html"
}

function loadPage(path){
fetch(routes[path])
.then(res=>res.text())
.then(html=>{
document.getElementById("modal-body").innerHTML=html
})
}

window.openModal=function(url,icon,title){
const path=url.replace(/^\/|\/index\.html$/g,'')
document.getElementById("modal").style.display="flex"
document.getElementById("m-icon").innerText=icon
document.getElementById("m-name").innerText=title
loadPage(path)
history.pushState({path:path},"","/"+path)
}

window.closeModal=function(){
document.getElementById("modal").style.display="none"
history.pushState({}, "", "/")
}

window.addEventListener("popstate",(e)=>{
if(e.state && e.state.path){
loadPage(e.state.path)
}else{
document.getElementById("modal").style.display="none"
}
})

const path=location.pathname.replace(/^\/+|\/+$/g,'')
if(routes[path]){
openModal("/"+path+"/index.html")
}
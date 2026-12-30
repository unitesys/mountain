const tabs=[...document.querySelectorAll('[role=tab]')]
const pages=document.querySelector('.pages')
const query=document.getElementById('findTopic')
const statusLine=document.getElementById('matches')
const next=document.getElementById('nextTopic')
const panel=t=>document.getElementById(t.getAttribute('aria-controls'))
function display(){
 const active=tabs.find(t=>panel(t).id===location.hash.slice(1))||tabs[0]
 const words=query.value.trim().toLowerCase().replaceAll('填平','整平').replaceAll('橋樑','橋梁').split(/\s+/)
 const searching=!!words[0]
 let count=0
 for(const t of tabs){
  const current=t===active
  t.tabIndex=current?0:-1
  t.setAttribute('aria-selected',String(current&&!searching))
  const page=panel(t)
  page.hidden=!searching&&!current
  for(const row of page.children){
   const text=(t.textContent+row.textContent).toLowerCase()
   row.hidden=searching&&!words.every(w=>text.includes(w))
   if(!row.hidden)count++
  }
 }
 statusLine.hidden=!searching
 statusLine.textContent=count?'全書搜尋 · 找到 '+count+' 則說明':'找不到相關說明，請改用「步道」或「配額」等短詞。'
 const target=tabs[(tabs.indexOf(active)+1)%tabs.length]
 next.hidden=searching
 next.textContent=(target===tabs[0]?'回到':'下一章　')+target.textContent+' →'
 next.onclick=()=>{selectTab(target);pages.focus()}
 pages.scrollTop=0
}
function selectTab(t){
 query.value=''
 history.replaceState(null,'','#'+panel(t).id)
 display()
}
tabs.forEach((t,i)=>{
 t.onclick=()=>selectTab(t)
 t.onkeydown=e=>{
  const n=tabs.length
  const j={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[e.key]
  if(j===undefined)return
  e.preventDefault()
  selectTab(tabs[j])
  tabs[j].focus()
 }
})
function exitBook(){
 if(window.opener||history.length===1)window.close()
 else history.back()
}
document.getElementById('exitBook').onclick=exitBook
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||e.isComposing)return
 e.preventDefault()
 if(query.value){query.value='';display()}
 else exitBook()
})
window.addEventListener('hashchange',()=>{query.value='';display()})
query.oninput=display
display()

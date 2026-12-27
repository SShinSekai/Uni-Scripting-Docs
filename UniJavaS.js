let lastShow = localStorage.getItem("lastShow") || "introduction";

const Aliases = {"introduction": "/introduction"}
const pages = [...document.querySelectorAll(".page[data-route]")]

window.addEventListener('DOMContentLoaded', () => {
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.add('sidebar-closed');
    }
});

function showdorpdownbutton(id){
   if(id){
    let dropdowngroup = document.getElementById(id);
     if(dropdowngroup.style.display === "none"){
       dropdowngroup.style.display = "block"
    }else{
        dropdowngroup.style.display = "none"
    }
   }else{
   }
}

function toggleChangelogTabs(){
    let ChangelogTab = document.getElementById("ChangeLogTab")
    if (ChangelogTab.style.display === "none"){
        ChangelogTab.style.display = "block"
    }else{
         ChangelogTab.style.display = "none"
    }
}

function toggleFaqTab(){
    let FaqTab = document.getElementById("FaqTab")
    if (FaqTab.style.display === "block"){
        FaqTab.style.display = "none"
    }else{
        FaqTab.style.display = "block"
    }
}

function show(page,id) {

    let sections = document.querySelectorAll('.content > div');

    sections.forEach(sec => {
        sec.style.display = "none";
    });

    if (page == null) {
        document.getElementById(lastShow).style.display = "block";
    } else {
        lastShow = page;

        localStorage.setItem("lastShow", page);

        document.getElementById(page).style.display = "block";

        console.log(lastShow);
    }
    showdorpdownbutton(id)
}

function toggleinfo(infoid) {
    let info = document.getElementById(infoid);

    if (getComputedStyle(info).display === "none") {
        info.style.display = "block";
    } else {
        info.style.display = "none";
    }
}

function scrollto(id, page, card) {
    show(page, null);

    let object = document.getElementById(card);

    if (object && getComputedStyle(object).display === "none") {
        toggleinfo(card);
    }

    requestAnimationFrame(() => {
        let target = document.getElementById(id);

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
}

function toggleSidebar(){
    document.getElementById('sidebar').classList.toggle('sidebar-closed');
    document.getElementById('backdrop').classList.toggle('active');
}

function findpage(path){
    let best = null;
    for(const p of pages){
        const r = p.dataset.route;
        if ((path === r || path.startswith(r + "/")) &&
        (!best || r.length > NodeList.dataset.route.length)) best = p;
    }
    if(best){
        return best
    }
}

function route() {
  let path = decodeURIComponent(location.hash.replace(/^#\/?/, ""))
               .toLowerCase().replace(/\/$/, "") || "base/introduction";
  path = ALIASES[path] || path;

  const page = findPage(path) || document.querySelector('[data-route="404"]');
  pages.forEach(p => p.hidden = p !== page);
  document.title = page.dataset.title + " | UNI Scripting Docs";

  document.querySelectorAll(".sidebar a").forEach(a =>
    a.setAttribute("aria-current", a.hash === "#/" + page.dataset.route ? "page" : "false"));

  // sub-bagian: #/components/camera/properties → scroll ke <h2 id="properties">
  const sub = path.slice(page.dataset.route.length + 1);
  const target = sub && page.querySelector("#" + CSS.escape(sub));
  target ? target.scrollIntoView() : window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
window.addEventListener("DOMContentLoaded", route);

document.addEventListener("click", e => {
  if (e.target.matches(".copy-link")) navigator.clipboard.writeText(location.href);
});

 class UniVector extends HTMLElement {
            constructor() {
                super();
            }
        }

        // Mendaftarkan tag <uni-vector> ke browser
        customElements.define('uni-vector', UniVector)
class DocsTag extends HTMLElement {
    connectedCallback(){
        const tagType = this.getAttribute("tagType") || "tagName" ;
        this.innerHTML = '<h3>#<strong>${tagType}</strong></h3>';
    }
}

customElements.define('docs-tag',DocsTag)
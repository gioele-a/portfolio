document.querySelectorAll('.work-item[data-clickable="true"]').forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.getElementById("modalTitle").textContent = btn.textContent;
    document.getElementById("modalText").textContent = "Descrizione del progetto…";
    document.getElementById("workModal").style.display="block";
  });
});

function closeModal(){
  document.getElementById("workModal").style.display="none";
}

document.getElementById("modalClose").onclick = closeModal;
document.getElementById("modalBackdrop").onclick = closeModal;

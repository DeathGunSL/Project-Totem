function mudarTela(tela) {
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
  document.getElementById(`tela-${tela}`).classList.add("ativa");
}

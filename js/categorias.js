const ref = db.ref("categorias");

$("#salvar").click(function () {
  let nome = $("#nome").val();
  let informações = $("#info").val();

  if (nome === "" || informações === "") {
    alert("Preencha todos os campos");
    return;
  }

  ref.push({ nome, informações }); // Salvar do database
  limpar();
});

function limpar() {
    $("#nome").val("");
    $("#info").val("");
    $("#nome").focus();
}

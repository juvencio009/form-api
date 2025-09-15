const form = document.getElementById("meuFormulario");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // não deixa a página recarregar

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  try {
    // Mudança principal: URL do Render
    const res = await fetch("https://form-api-ub1b.onrender.com/enviar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await res.json();
    successMsg.textContent = result.message;
    successMsg.style.color = "green";
    form.reset();
  } catch (err) {
    successMsg.textContent = "Erro ao enviar dados!";
    successMsg.style.color = "red";
    console.error(err);
  }
});

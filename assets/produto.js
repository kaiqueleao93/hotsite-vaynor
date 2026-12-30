const form = document.querySelector(".lab form");
const output = form.querySelector("output");
const dinheiro = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});
const minutos = (hora) => {
  const [h, m] = hora.split(":").map(Number);
  return 60 * h + m;
};
function simular(data) {
  if (data.has("resposta")) {
    return data.get("resposta") === "1"
      ? "Resposta correta! Agora você pode acompanhar o grupo até a mesa."
      : "Tente outra vez. Antes de escolher a mesa, descubra o tamanho do grupo.";
  }
  if (data.has("inicio")) {
    const inicio = minutos(data.get("inicio"));
    const fim = minutos(data.get("fim"));
    if (inicio === fim)
      return "Escolha horários diferentes para a entrada e a saída.";
    const total = ((fim - inicio + 1440) % 1440) - Number(data.get("pausa"));
    if (total <= 0) return "O intervalo deve ser menor que a duração do turno.";
    return (
      "Tempo trabalhado de " +
      Math.floor(total / 60) +
      "h " +
      String(total % 60).padStart(2, "0") +
      "min" +
      (fim < inicio ? " (saída no dia seguinte)." : ".")
    );
  }
  const [saldo, entradas, saidas] = [0, 1, 2].map((i) =>
    Math.round(Number(data.get("valor" + i)) * 100),
  );
  return (
    "Saldo previsto de " +
    dinheiro.format((saldo + entradas - saidas) / 100) +
    "."
  );
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  output.textContent = simular(new FormData(form));
});
for (const event of ["reset", "input"])
  form.addEventListener(event, () => {
    output.textContent = "";
  });

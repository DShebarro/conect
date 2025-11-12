document.getElementById("searchForm").onsubmit = async (e) => {
  e.preventDefault();
  const query = document.getElementById('query').value;
  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = "Buscando resposta...";
  // Exemplo simplificado: usar fetch para Gemini API
  try {
    const response = await fetch("https://api.gemini.google.com/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: query })
    });
    const data = await response.json();
    resultsDiv.innerHTML = data.resultado || "Nenhum resultado encontrado.";
  } catch (err) {
    resultsDiv.innerHTML = "Erro ao conectar com Gemini.";
  }
}

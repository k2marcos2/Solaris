// Cole aqui o URL do Apps Script implantado
const apiURL = "https://script.google.com/macros/s/AKfycby9BePOSCVT5IWWT7q6wl5CL87E5hV3hgVoCp-FOkuituH0vcPhZjVcjcwSJBx20qizjA/exec";

async function carregarArquivos() {
  const container = document.getElementById('files');
  container.innerHTML = "<p>Carregando arquivos...</p>";

  try {
    const response = await fetch(apiURL);
    const files = await response.json();

    container.innerHTML = "";

    if (files.length === 0) {
      container.innerHTML = "<p>Nenhum arquivo encontrado.</p>";
      return;
    }

    files.forEach(file => {
      const div = document.createElement('div');
      div.className = 'file';
      div.innerHTML = `
        <strong>${file.name}</strong><br>
        <a href="${file.url}" target="_blank">📥 Baixar</a>
      `;
      container.appendChild(div);
    });

  } catch (error) {
    console.error("Erro ao carregar arquivos:", error);
    container.innerHTML = "<p>❌ Erro ao carregar arquivos. Tente novamente.</p>";
  }
}

// Atualiza a lista automaticamente a cada 60 segundos
setInterval(carregarArquivos, 60000);

// Carrega imediatamente ao abrir
carregarArquivos();

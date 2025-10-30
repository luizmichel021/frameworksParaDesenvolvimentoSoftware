console.log("Script carregado!");
console.log("controller.js carregado!");

document.getElementById('cep').addEventListener('blur', function () {
  const cep = this.value.replace(/\D/g, '');

  if (cep.length !== 8) {
    alert('CEP inválido! Digite um CEP com 8 dígitos.');
    return;
  }

  const url = `https://viacep.com.br/ws/${cep}/json/`;
  console.log("Buscando:", url);

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error('Erro na resposta');
      return response.json();
    })
    .then(data => {
      if (data.erro) {
        alert('CEP não encontrado!');
        return;
      }
      document.getElementById('rua').value = data.logradouro;
      document.getElementById('bairro').value = data.bairro;
      document.getElementById('cidade').value = data.localidade;
      document.getElementById('estado').value = data.uf;
      console.log("Dados preenchidos:", data);
    })
    .catch(error => console.error('Erro ao buscar o CEP:', error));
});

document.getElementById('btnLimpar').addEventListener('click', () => {
  document.querySelectorAll('#formEndereco input').forEach(input => input.value = '');
});

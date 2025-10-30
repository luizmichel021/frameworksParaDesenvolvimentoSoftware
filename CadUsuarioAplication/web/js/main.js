console.log("main.js carregado!");


$('#cep').on('blur', function () {
  const cep = $(this).val().replace(/\D/g, '');

  if (cep.length !== 8) {
    alert('CEP inválido! Digite um CEP com 8 números.');
    return;
  }

  const url = `https://viacep.com.br/ws/${cep}/json/`;
  console.log("Buscando:", url);

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error('Erro ao consultar o ViaCEP');
      return response.json();
    })
    .then(data => {
      if (data.erro) {
        alert('CEP não encontrado!');
        return;
      }

      $('#rua').val(data.logradouro);
      $('#bairro').val(data.bairro);
      $('#cidade').val(data.localidade);
      $('#estado').val(data.uf);
      console.log("Endereço encontrado:", data);
    })
    .catch(error => console.error('Erro na API:', error));
});

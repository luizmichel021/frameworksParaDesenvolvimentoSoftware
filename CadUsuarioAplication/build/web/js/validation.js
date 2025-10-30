console.log("validation.js carregado!");

$(document).ready(function () {

  $('#formCadastro').on('submit', function (e) {
    e.preventDefault();


    $('#formCadastro input').each(function () {
      if ($(this).val().trim() === '') {
        $(this).addClass('is-invalid');
        valido = false;
      } else {
        $(this).removeClass('is-invalid');
      }
    });

    const email = $('#email').val().trim();
    const regexEmail = /^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$/;

    if (!regexEmail.test(email)) {
      alert('E-mail inválido! Por favor, verifique o formato.');
      $('#email').addClass('is-invalid');
      valido = false;
    } else {
      $('#email').removeClass('is-invalid');
    }

    if (valido) {
      alert('Formulário enviado com sucesso!');
      $('#formCadastro')[0].reset();
    } else {
      alert('Por favor, preencha todos os campos corretamente.');
    }
  });
});

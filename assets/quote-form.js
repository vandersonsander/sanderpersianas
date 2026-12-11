const quoteForm = document.querySelector('#quote-form');

quoteForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = new FormData(quoteForm);
  const name = fields.get('name').trim();
  const location = fields.get('location').trim();
  const service = fields.get('service');
  const message = `Olá, Sander Persianas! Meu nome é ${name} (${location}). Gostaria de um orçamento gratuito para: ${service}.`;
  const whatsappUrl = new URL('https://wa.me/5511983236336');
  whatsappUrl.searchParams.set('text', message);

  window.open(whatsappUrl.href, '_blank', 'noopener,noreferrer');
});

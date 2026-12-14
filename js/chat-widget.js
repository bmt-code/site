// Chat ao vivo da BMT (Chatwoot self-hosted em chat.bmt-brazil.com, caixa "Site BMT").
// Fica à esquerda: o botão de WhatsApp do site ocupa o canto direito.
// Segue o idioma do site: lê <html lang> (pt-BR | en | es-LA) e acompanha a troca de idioma.
(function () {
  var BASE_URL = 'https://chat.bmt-brazil.com';
  var TOKEN = '84zxbiXG55oF25h9ijJYQtX6';
  var LOCALES = { 'pt-BR': 'pt_BR', 'en': 'en', 'es-LA': 'es' };

  function locale() {
    var lang = document.documentElement.lang || 'pt-BR';
    return LOCALES[lang] || (lang.indexOf('es') === 0 ? 'es' : lang.indexOf('en') === 0 ? 'en' : 'pt_BR');
  }

  window.chatwootSettings = { position: 'left', type: 'standard', launcherTitle: '', locale: locale() };

  window.addEventListener('chatwoot:ready', function () {
    // o i18n do site pode trocar o <html lang> antes do widget ficar pronto
    window.$chatwoot.setLocale(locale());
    new MutationObserver(function () {
      if (window.$chatwoot) window.$chatwoot.setLocale(locale());
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  });

  var s = document.createElement('script');
  s.src = BASE_URL + '/packs/js/sdk.js';
  s.async = true;
  s.onload = function () {
    window.chatwootSDK.run({ websiteToken: TOKEN, baseUrl: BASE_URL });
  };
  document.head.appendChild(s);
})();

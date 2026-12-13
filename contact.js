(() => {
  const translations = {
  "ru": [
    "Поддержка",
    "Есть вопрос по HsReconnect?",
    "Напиши мне на почту или в Telegram. Если что-то не работает, укажи версию HsReconnect и что произошло. Не присылай ключ активации.",
    "Электронная почта"
  ],
  "en": [
    "Support",
    "Need help with HsReconnect?",
    "Email me or message me on Telegram. If something went wrong, tell me your HsReconnect version and what happened. Keep your activation key private.",
    "Email"
  ],
  "zh-Hans": [
    "联系支持",
    "使用 HsReconnect 时遇到问题？",
    "请通过电子邮件或 Telegram 直接联系我。遇到故障时，请说明 HsReconnect 版本和具体情况。请勿发送激活密钥。",
    "电子邮件"
  ],
  "pt-BR": [
    "Suporte",
    "Precisa de ajuda com o HsReconnect?",
    "Fale comigo por e-mail ou pelo Telegram. Se algo deu errado, diga qual versão do HsReconnect você usa e o que aconteceu. Não envie sua chave de ativação.",
    "E-mail"
  ]
};
  const labels = translations[document.documentElement.lang] || translations.en;
  document.querySelector('.to-contact').textContent = labels[0];
  document.querySelector('.contact-label').textContent = labels[0];
  document.querySelector('#contact-title').textContent = labels[1];
  document.querySelector('#support p').textContent = labels[2];
  document.querySelector('#support small').textContent = labels[3];
})();

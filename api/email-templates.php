<?php
/*
 * Templates HTML dos e-mails (layout em <table> + estilos inline,
 * compatível com Gmail, Outlook, Apple Mail, Yahoo e Hotmail).
 * Visual sóbrio, no tom de um e-mail escrito pela equipe: sem ícones,
 * sem degradês, uma coluna de texto e links diretos.
 * Suporta tema claro e escuro. Não acessível pela web (api/.htaccess).
 */
declare(strict_types=1);

const EMAIL_SITE = 'https://www.summitorlando.com.br';
const EMAIL_LOGO = EMAIL_SITE . '/assets/img/logo-summit-light.png';
const EMAIL_WA   = 'https://wa.me/16893278539';
const EMAIL_IG   = 'https://www.instagram.com/summitorlando';

const E_FONT    = "'Helvetica Neue',Helvetica,Arial,sans-serif";
const E_SERIF   = "Georgia,'Times New Roman',serif";

function e_h(string $s): string
{
    return htmlspecialchars($s, ENT_QUOTES | ENT_HTML5, 'UTF-8');
}

/** Botão retangular simples (funciona até no Outlook desktop). */
function e_button(string $href, string $label): string
{
    return '<table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr>'
        . '<td bgcolor="#15164f" class="btn" style="border-radius:6px;background:#15164f;">'
        . '<a href="' . e_h($href) . '" target="_blank" class="btn" style="display:inline-block;padding:12px 22px;font-family:' . E_FONT . ';font-size:15px;font-weight:bold;line-height:18px;color:#ffffff;text-decoration:none;border-radius:6px;">'
        . $label . '</a></td></tr></table>';
}

/** Estrutura comum: logo, corpo de texto e rodapé discreto. */
function e_layout(string $lang, string $preheader, string $title, string $content, string $footerNote): string
{
    $en = $lang === 'en';

    return '<!DOCTYPE html>
<html lang="' . ($en ? 'en' : 'pt-BR') . '" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>' . e_h($title) . '</title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
<style>
  :root{color-scheme:light dark;supported-color-schemes:light dark}
  body,table,td,a{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}
  table,td{mso-table-lspace:0pt;mso-table-rspace:0pt}
  img{-ms-interpolation-mode:bicubic;border:0;outline:none;text-decoration:none}
  a[x-apple-data-detectors]{color:inherit!important;text-decoration:none!important}
  @media (prefers-color-scheme:dark){
    .bg{background:#0b0d1f!important}
    .card{background:#14172e!important;border-color:#262a4a!important}
    .txt{color:#e6e6ee!important}
    .ttl{color:#ffffff!important}
    .muted{color:#9a9db5!important}
    .line{border-color:#262a4a!important}
    .lnk{color:#e3bf6a!important}
    .btn{background:#e3bf6a!important;color:#14172e!important}
  }
  [data-ogsc] .bg{background:#0b0d1f!important}
  [data-ogsc] .card{background:#14172e!important;border-color:#262a4a!important}
  [data-ogsc] .txt{color:#e6e6ee!important}
  [data-ogsc] .ttl{color:#ffffff!important}
  [data-ogsc] .muted{color:#9a9db5!important}
  [data-ogsc] .line{border-color:#262a4a!important}
  [data-ogsc] .lnk{color:#e3bf6a!important}
  [data-ogsc] .btn{background:#e3bf6a!important;color:#14172e!important}
  @media only screen and (max-width:620px){
    .container{width:100%!important}
    .px{padding-left:24px!important;padding-right:24px!important}
  }
</style>
</head>
<body class="bg" style="margin:0;padding:0;background:#f4f3ef;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">' . e_h($preheader) . '&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" class="bg" width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="#f4f3ef" style="background:#f4f3ef;">
<tr><td align="center" style="padding:32px 12px;">
  <!--[if mso]><table role="presentation" width="560" border="0" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
  <table role="presentation" class="container" width="560" border="0" cellpadding="0" cellspacing="0" style="width:560px;max-width:560px;">

    <tr><td bgcolor="#15164f" class="px" style="padding:22px 36px;background:#15164f;border-radius:8px 8px 0 0;">
      <a href="' . EMAIL_SITE . '" target="_blank"><img src="' . EMAIL_LOGO . '" width="150" height="33" alt="Summit Rent a Car" style="display:block;width:150px;height:auto;color:#ffffff;font-family:' . E_FONT . ';font-size:16px;font-weight:bold;"></a>
    </td></tr>

    <tr><td class="card px txt" bgcolor="#ffffff" style="padding:34px 36px 30px;background:#ffffff;border:1px solid #e5e3dc;border-top:0;border-radius:0 0 8px 8px;font-family:' . E_FONT . ';font-size:16px;line-height:25px;color:#2a2c3d;">
      ' . $content . '
    </td></tr>

    <tr><td class="px muted" style="padding:22px 36px 0;font-family:' . E_FONT . ';font-size:12px;line-height:19px;color:#8a8c99;">
      Summit Rent a Car &middot; Orlando, FL &middot; <a href="' . EMAIL_SITE . '" target="_blank" class="muted" style="color:#8a8c99;text-decoration:underline;">summitorlando.com.br</a> &middot; <a href="' . EMAIL_IG . '" target="_blank" class="muted" style="color:#8a8c99;text-decoration:underline;">Instagram</a><br>
      ' . $footerNote . '
    </td></tr>
  </table>
  <!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>
</body>
</html>';
}

/**
 * E-mail para o cliente com os links dos ebooks.
 * @param array<int,array{title:string,file:string}> $books
 */
function email_ebook_client(string $lang, string $nome, array $books): string
{
    $en = $lang === 'en';
    $first = e_h(explode(' ', $nome)[0]);
    $one = count($books) === 1;

    $list = '';
    foreach ($books as $i => $b) {
        $url = EMAIL_SITE . '/assets/ebooks/' . rawurlencode($b['file']);
        $list .= '<tr><td class="line" style="padding:16px 0;border-top:1px solid #e5e3dc;' . ($i === count($books) - 1 ? 'border-bottom:1px solid #e5e3dc;' : '') . '">
          <p class="ttl" style="margin:0 0 4px;font-family:' . E_SERIF . ';font-size:18px;line-height:24px;color:#15164f;">' . e_h($b['title']) . '</p>
          <a href="' . e_h($url) . '" target="_blank" class="lnk" style="font-family:' . E_FONT . ';font-size:14px;font-weight:bold;color:#9a7420;text-decoration:underline;">' . ($en ? 'Download PDF' : 'Baixar PDF') . '</a>
        </td></tr>';
    }

    if ($en) {
        $content = '
      <p style="margin:0 0 16px;">Hi ' . $first . ',</p>
      <p style="margin:0 0 22px;">Thanks for your interest. ' . ($one ? 'Here is the guide' : 'Here are the guides') . ' you asked for:</p>
      <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="margin:0 0 24px;">' . $list . '</table>
      <p style="margin:0 0 22px;">If you are going to rent a car in Orlando, send us a message on WhatsApp. We will get back to you with a quote, usually within the same day.</p>
      ' . e_button(EMAIL_WA, 'Message us on WhatsApp') . '
      <p style="margin:28px 0 0;">Have a great trip,<br><strong>Summit Rent a Car team</strong></p>';
    } else {
        $content = '
      <p style="margin:0 0 16px;">Oi, ' . $first . ',</p>
      <p style="margin:0 0 22px;">Obrigado pelo interesse. ' . ($one ? 'Segue o guia' : 'Seguem os guias') . ' que você pediu:</p>
      <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="margin:0 0 24px;">' . $list . '</table>
      <p style="margin:0 0 22px;">Se for alugar carro em Orlando, chama a gente no WhatsApp. A gente responde em português e te passa a cotação, normalmente no mesmo dia.</p>
      ' . e_button(EMAIL_WA, 'Falar no WhatsApp') . '
      <p style="margin:28px 0 0;">Boa viagem!<br><strong>Equipe Summit Rent a Car</strong></p>';
    }

    return e_layout(
        $lang,
        $en ? ($one ? 'Your Orlando guide is ready to download.' : 'Your Orlando guides are ready to download.')
            : ($one ? 'Seu guia de Orlando está pronto para baixar.' : 'Seus guias de Orlando estão prontos para baixar.'),
        $en ? 'Your Summit Rent a Car ebooks' : 'Seus ebooks da Summit Rent a Car',
        $content,
        $en ? 'You are receiving this email because you requested our ebooks on our website.'
            : 'Você recebeu este e-mail porque pediu nossos ebooks pelo site.'
    );
}

/** Aviso interno de novo lead. */
function email_ebook_owner(string $nome, string $email, string $telefone, string $idioma, array $bookKeys, bool $sent): string
{
    $digits = preg_replace('/\D+/', '', $telefone);
    $rows = [
        'Nome'     => e_h($nome),
        'E-mail'   => '<a href="mailto:' . e_h($email) . '" class="lnk" style="color:#1f218c;">' . e_h($email) . '</a>',
        'Telefone' => '<a href="https://wa.me/' . $digits . '" target="_blank" class="lnk" style="color:#1f218c;">' . e_h($telefone) . '</a>',
        'Idioma'   => $idioma === 'en' ? 'Inglês' : 'Português',
        'Ebooks'   => e_h(implode(', ', $bookKeys)),
        'Data'     => gmdate('d/m/Y H:i') . ' UTC',
        'E-mail ao cliente' => $sent ? 'enviado' : '<strong style="color:#c0392b;">não foi enviado</strong>',
    ];
    $tr = '';
    foreach ($rows as $k => $v) {
        $tr .= '<tr>
          <td width="140" valign="top" class="line muted" style="padding:9px 0;border-bottom:1px solid #e5e3dc;font-size:14px;color:#8a8c99;">' . $k . '</td>
          <td valign="top" class="line" style="padding:9px 0;border-bottom:1px solid #e5e3dc;font-size:15px;">' . $v . '</td>
        </tr>';
    }

    $content = '
      <p class="ttl" style="margin:0 0 6px;font-family:' . E_SERIF . ';font-size:20px;line-height:26px;color:#15164f;">Novo lead pelo formulário de ebooks</p>
      <p class="muted" style="margin:0 0 20px;font-size:14px;color:#8a8c99;">Responda este e-mail para falar direto com a pessoa, ou clique no telefone para abrir o WhatsApp.</p>
      <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-top:1px solid #e5e3dc;" class="line">' . $tr . '</table>';

    return e_layout(
        'pt',
        'Novo lead: ' . $nome . ' (' . $email . ')',
        'Novo lead: ' . $nome,
        $content,
        'Aviso automático do site.'
    );
}

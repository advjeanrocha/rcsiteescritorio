# Rocha e Campos Advogados

Site institucional (landing page) do escritório **Rocha & Campos Advogados** — Penha de França, São Paulo/SP.

Site estático, autossuficiente, em HTML/CSS/JavaScript puro (sem build, sem dependências).

## Recursos

- Bilíngue **PT/EN** com alternância de idioma
- Seções: Início, Sobre, Áreas de Atuação, FAQ e Contato
- FAQ em acordeão, menu mobile, animações de scroll e mapa integrado
- Botões de contato via WhatsApp e link para Instagram
- Aviso de cookies e Política de Privacidade em conformidade com a LGPD (Lei nº 13.709/2018)

## Estrutura

```
index.html                   # página completa
privacidade.html              # Política de Privacidade (LGPD)
assets/logo-horizontal.png   # logo (cabeçalho / rodapé)
assets/logo-mark.jpeg        # monograma (herói / sobre)
assets/cookie-consent.js     # aviso de cookies (compartilhado pelas duas páginas)
```

## Como rodar

Basta abrir o `index.html` no navegador, ou servir a pasta com qualquer servidor estático:

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## Configuração

O número do WhatsApp está definido em `index.html`, na variável `WPP_NUMBER`
(formato: código do país + DDD + número, apenas dígitos). Substitua pelo número real do escritório.

## LGPD — cookies e privacidade

- O aviso de cookies (`assets/cookie-consent.js`) aparece na primeira visita a qualquer página,
  em português ou inglês conforme o idioma ativo. A escolha do visitante fica salva no
  `localStorage` (`rc_cookie_consent`) e pode ser reaberta a qualquer momento pelo link
  "Gerenciar cookies" no rodapé.
- O mapa incorporado (Google Maps) só é carregado depois que o visitante aceita cookies não
  essenciais — antes disso é exibido um card com o endereço e um link direto para o Google Maps.
- A `privacidade.html` reúne as informações exigidas pela LGPD (controlador, dados coletados,
  finalidade, base legal, cookies, compartilhamento com terceiros, direitos do titular etc.).
  Revise o conteúdo — em especial a data de "última atualização" e os canais de contato — sempre
  que a política, o CNPJ ou os dados do escritório mudarem.

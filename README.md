# Rocha e Campos Advogados

Site institucional (landing page) do escritório **Rocha & Campos Advogados** — Penha de França, São Paulo/SP.

Site estático, autossuficiente, em HTML/CSS/JavaScript puro (sem build, sem dependências).

## Recursos

- Bilíngue **PT/EN** com alternância de idioma
- Seções: Início, Sobre, Áreas de Atuação, FAQ e Contato
- FAQ em acordeão, menu mobile, animações de scroll e mapa integrado
- Botões de contato via WhatsApp e link para Instagram

## Estrutura

```
index.html                 # página completa
assets/logo-horizontal.png # logo (cabeçalho / rodapé)
assets/logo-mark.jpeg      # monograma (herói / sobre)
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

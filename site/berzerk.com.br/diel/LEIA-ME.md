# Catálogo DIEL

Tudo da vitrine e das páginas de produto sai de `produtos.json`. Com a lista vazia, o site fica como está.

## Categoria

```json
{ "id": "camisetas", "nome": "Camisetas", "ordem": 1 }
```

## Produto

```json
{
  "slug": "camiseta-basica-preta",
  "nome": "Camiseta Básica Preta",
  "categoria": "camisetas",
  "preco": 12990,
  "preco_antigo": 15990,
  "fotos": ["/diel/fotos/camiseta-basica-preta/1.jpg", "/diel/fotos/camiseta-basica-preta/2.jpg"],
  "descricao": "Algodão 100%, modelagem regular.",
  "tamanhos": ["P", "M", "G", "GG"],
  "cores": ["Preto"],
  "destaque": true
}
```

- `slug`: endereço da página (`/produto/<slug>`). Só letras minúsculas, números e hífen.
- `preco` e `preco_antigo`: em **centavos** (R$ 129,90 = `12990`). `preco_antigo` é opcional (aparece riscado).
- `fotos`: a primeira é a do cartão. Guarde em `fotos/<slug>/`, de preferência com fundo branco.
- `tamanhos` e `cores`: opcionais (lista vazia esconde o seletor).
- `destaque`: aparece primeiro dentro da categoria.

WhatsApp, parcelas e desconto no Pix: `config.js`.

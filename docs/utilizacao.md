---
sidebar_position: 3
title: Como utilizar
---

# 📖 Como utilizar

## 1 — Registar uma viatura

Escolha a opção `1` e preencha os dados pedidos:

```text
--- Registar viatura ---
Matrícula (ex.: AA-00-BB): AA-11-BB
Marca: Renault
Modelo: Clio
Ano: 2019
Preço (EUR): 12500
Viatura AA-11-BB registada com sucesso.
```

:::warning Regras de validação
- A matrícula tem de ter o formato **AA-00-BB**.
- A marca e o modelo são **obrigatórios**.
- O ano tem de estar entre **1900** e o ano atual.
- O preço tem de ser **maior que zero** (aceita vírgula ou ponto).
:::

## 2 — Listar viaturas

A opção `2` mostra todas as viaturas numa tabela, com o total no fim.

## 3 — Editar uma viatura

Escolha a opção `3` e indique a matrícula. Carregue **Enter** nos campos que não quer alterar.

## 4 — Eliminar uma viatura

A opção `4` pede **confirmação** (`s`/`n`) antes de apagar.

:::danger Atenção
Uma viatura eliminada **não pode ser recuperada**.
:::

## 5 — Pesquisar

A opção `5` procura em simultâneo na matrícula, na marca e no modelo. Basta escrever **parte do texto**: `ren` encontra *Renault*.

## 6 — Vender uma viatura

A opção `6` muda o estado da viatura de `disponivel` para `vendida`. Uma viatura vendida **não pode ser vendida outra vez**.

## Estados de uma viatura

```text
  Registar           Vender
 ─────────► disponivel ─────────► vendida
                │
                │ Eliminar
                ▼
          (registo apagado)
```
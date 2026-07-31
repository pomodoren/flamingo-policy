# Simulatori i Politikave Flamingo — Versioni në shqip

Ky version ndjek një rrjedhë me tre hapa:

1. **Zgjidh politikat**
2. **Shiko potencialin, rezultatet dhe hendekun e zbatimit**
3. **Organizo qeverinë si sistem zbatimi**

## Struktura e skedarëve

- `index.html` — struktura e faqes
- `styles.css` — paraqitja vizuale
- `data.js` — politikat, ministritë, treguesit, kushtet dhe formacionet
- `engine.js` — llogaritjet për kohën, buxhetin, qeverisjen dhe ndikimin
- `team.js` — logjika e formacioneve dhe mbështetjes institucionale
- `viewer.js` — ndërfaqja dhe ndërveprimet

## Konfigurimet e qeverisë

- Qeveri e Balancuar `4-3-3`
- Qeveri Sociale `4-4-2`
- Qeveri Zhvillimore `3-4-3`
- Qeveri e Reformave `5-3-2`

Institucionet që nuk janë pjesë e formacionit kryesor shfaqen te **Institucionet në pritje**.
Ato mbeten pjesë e shtetit, por kontribuojnë me koeficient më të ulët.

## Nisja lokale

Meqë projekti përdor module JavaScript, ekzekuto:

```bash
python -m http.server 8000
```

Pastaj hap:

```text
http://localhost:8000
```

# Flamingo Policy Simulator — Policy-first prototype

This version follows a three-step user journey:

1. **Choose policies**
2. **See their potential results and implementation gap**
3. **Build the government as the delivery solution**

## File structure

- `index.html` — policy-first page structure
- `styles.css` — full application styling
- `data.js` — policies, ministries, indicators, conditions and formation data
- `engine.js` — time, budget, governance and impact calculations
- `team.js` — ministry formation and policy-coverage calculations
- `viewer.js` — interface rendering and interactions

## Core concept

Policies define **what the country wants to achieve**.

The initial results section shows:

- theoretical policy potential;
- achieved results;
- governance constraints;
- the implementation gap.

The football-government section comes afterwards. It is presented as the mechanism for improving delivery:

- ministries are players;
- positions represent strategic roles;
- every policy requires one main ministry and several supporting ministries;
- the formation changes delivery effectiveness, not theoretical policy potential.

## Run locally

Because JavaScript modules are used, run a local server:

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000
```


## Multiple government configurations

Available configurations:

- Balanced `4-3-3`
- Social `4-4-2`
- Development `3-4-3`
- Reform `5-3-2`

Changing the configuration resets the starting eleven to a formation-specific default.

All ministries not assigned to a starting position appear on the **substitutes bench**. They remain available to the state but contribute at the reduced `bench` multiplier.

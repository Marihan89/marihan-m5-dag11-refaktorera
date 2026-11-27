# Refaktorering av kassan

## 1. Kodlukter jag hittade

Skriv minst åtta. En kodlukt är något som gör koden svår att läsa, ändra eller testa (till exempel dåliga namn, duplicering, långa funktioner, magiska tal, gammal `var`, `==` istället för `===`, global state).

| Var (rad)               | Lukt                        | Varför det är ett problem                                              |
| ----------------------- | --------------------------- | ---------------------------------------------------------------------- |
| 1 function beraknaOrder | long function               | Hard for maintaincae and reading -> could be broken into small funcs   |
| 1 function beraknaOrder | more than one responsibilty | Harder for testing                                                     |
| 8 var nr                | using var definetion        | it could lead to unexpected behavior anywhere so better to use let     |
| 11 nr                   | naming isnt meaningful      |
| 14 paramters            | naming isnt meaningful      | it should reflect whats going to be passed                             |
| 15:18                   | naming isnt meaningful      | it should reflect what represents                                      |
| 19 var i                | using var in for loop       | it should be let as its block scope so it isnt accessiable out of loop |
| 26 ==                   | == instead of ===           | it should be === to compare value and type                             |
| 27,30,33, 0.25,1.12,..  | hard coded values           | hard to maitain better save as variables to edit once work everywhere  |
| 29,32,,35 if()          | nested if statments         | harder to read better to use as function                               |
| 2                       |                             |                                                                        |
| 2                       |                             |                                                                        |

## 2. Min plan för moduler

Vilka moduler vill jag ha, och vad ansvarar varje för? (Plan FÖRE du kodar.)

| Modul   | Ansvar                                             |
| ------- | -------------------------------------------------- | ------------ |
| Dishes  | Create , search , add, remove , update , dishes    | sokRatter    |
| Recipts | calculate discounts , totalcost , vat              | skapaKvitto  |
| Order   | manage and collect order data , view order details | beraknaOrder |

## 3. Det jag valde bort

Vilka förbättringar övervägde jag men valde bort, och varför?

## 4. Stegen jag tog

Ett steg per rad. Efter varje steg: testerna gröna? commit-meddelande?

| Steg | Testerna gröna? | Commit |
| ---- | --------------- | ------ |
|      |                 |        |

## 5. Före och efter

- Längsta funktionen före (rader):
- Längsta funktionen efter (rader):
- Antal magiska tal före / efter:
- Fick jag ändra något i testerna? (Svaret ska vara nej.)

## 6. Reflektion

Vad var svårast? Vad blev bättre? Vad skulle jag göra annorlunda?

# Projektiplaan

## Teema: E-pood raamatute müügiks.
Idee kirjeldus: Meie eesmärk on luua kasutajasõbralik ja kaasaegne veebipood, kus kliendid saavad mugavalt osta erinevaid raamatuid.
 Platvorm pakub laia valikut kirjandusžanre ja kiiret otsingufunktsiooni, et muuta ostuprotsess lihtsaks ja nauditavaks.

## Persoona:

Nimi ja vanus: Laura, 28-aastane.
Huvid: Laura on suur kirjandushuviline. Laura naudib ilukirjandust ja eneseabi raamatuid.

Laura vajab meie e-poodi kuna Laura otsib mugavat ja kiiret võimalust osta uusi ja populaarseid raamatuid. 
Ta hindab veebipoodi, mida on kerge kasutada ja mis võimaldab kiirelt leida soovitud raamatuid.


## Sarnased lahendused:

    Apollo e-pood
        Võrdlus: Meie projekt keskendub rohkem kasutajate mugavusele.
    Rahva Raamat
        Võrdlus: Meie veebileht keskendub paremini organiseeritud kataloogile ja kiirele
         juurdepääsule haruldastele või niširaamatutele, mida mainstream platvormid ei pruugi pakkuda.

## Figma projekti link

https://www.figma.com/design/ii4Au4bb6UUhOJA8nwB7RH/Untitled?node-id=0-1&t=p5j6RsOB8boqgbXU-1

## Docker Compose juhend

Projekti käivitamiseks Docker Compose abil:

1. Veenduge, et teil on installitud Docker ja Docker Compose

2. Kloonige projekt:
   ```bash
   git clone <projekti-url>
   cd <projekti-kaust>
   ```
3. Kopeerige .env.template .env file:
   ```bash
   cp .env.template .env
   cd backend
   cp .env.template .env
   cd ..
   ```


4. Käivitage Docker Compose:
   ```bash
   docker compose up
   ```

5. Frontendi taaskäivitamiseks (saab ka eraldi teha samamoodi backendile):
   ```bash
   docker compose up -d frontend --build
   ```

6. Rakendus on nüüd kättesaadav aadressil `http://localhost:3000`

7. Konteineri peatamiseks:
   ```bash
   docker compose down
   ```


## Baaskasutajade andmed
   1. Admin:admin
   2. Kasutaja:Parool123
# Phishing prin QR: stand demo pentru Chișinău

Proiect static pentru o expoziție de securitate cibernetică, adaptat pentru publicul din Republica Moldova. Toate paginile, mesajele de eroare, etichetele de accesibilitate și instrucțiunile sunt în română, cu diacritice. Limba documentelor și formatarea numerelor folosesc `ro-MD`.

HTML, CSS și JavaScript, fără compilare, npm, backend sau instrumente de analiză a vizitatorilor. Linkurile dintre pagini și căile către resursele proprii sunt relative. Paleta și funcțiile proiectului sunt păstrate.

## Fișiere

- `index.html` — pagina pentru echipa standului.
- `booth.html` — ecranul cu două coduri QR și descărcare PNG pentru tipărire.
- `phish.html` — formularul demonstrativ, cu avertisment vizibil.
- `decoy.html` — meniul cafenelei fictive și cuponul COFFEE50.
- `success.html` — explicația simulării și sfaturi practice.
- `admin.html` — contoarele locale și butonul de resetare.
- `styles.css`, `demo.js`, `booth.js` — stilurile și funcțiile paginilor.
- `.nojekyll` — dezactivează procesarea Jekyll pe GitHub Pages.

## Adaptarea pentru Republica Moldova

- Referințe la Chișinău și limbaj simplu: „scanează”, „cupon”, „parolă”, „date inventate”.
- Prețuri demonstrative în lei moldovenești (MDL): espresso 25 lei, cappuccino 35 lei, latte 40 lei, croissant 30 lei. Acestea sunt exemple pentru simulare, nu tarifele unei cafenele reale și nici o ofertă comercială.
- Exemplu de telefon în format local: `+373 6XX XX XXX`. Literele sunt intenționate: nu reprezintă un număr real.
- Explicații despre coduri QR de pe mese și afișe, parole de email, coduri SMS și mesaje suspecte despre MPay sau amenzi.
- Cafeneaua este fictivă. Proiectul nu reprezintă o afacere, MPay sau o instituție publică.

Pentru contextul local au fost consultate, la 29 noiembrie 2026:

- [Meniul Coffee Stop din Chișinău](https://coffeestop.md/meniu), ca reper pentru nivelul prețurilor în MDL. Sumele afișate în demonstrație sunt ilustrative, nu reproduc integral meniul sursei.
- [Avertizarea STISC despre mesaje care imită MPay](https://stisc.gov.md/ro/alerte/atentie-stisc-atentioneaza-despre-atacuri-phishing-0), pentru exemplul local și îndemnul de a verifica separat pe canalele oficiale.

## Publicarea pe GitHub Pages

1. Dezarhivează proiectul. Încarcă **conținutul** folderului `qr-quishing-demo` în rădăcina unui depozit GitHub. Fișierul `index.html` trebuie să fie în rădăcina folderului ales pentru publicare.
2. În setările depozitului, deschide **Settings → Pages**. Alege **Deploy from a branch**, ramura potrivită și folderul **/(root)**. Salvează setările.
3. După publicare, deschide `https://NUME.github.io/DEPOZIT/`, apoi ecranul standului.
4. Descarcă imaginile QR **de pe pagina publicată** `booth.html`. Codurile vor indica paginile din același folder. După schimbarea adresei sau a numelui depozitului, descarcă din nou imaginile PNG.

Nu trebuie schimbate adresele în cod. Codurile QR folosesc `new URL(numePagina, location.href).href`, cu nivelul de corectare a erorilor H. Codul este generat pe canvas la 280×280 pixeli. Fișierele `qr-varianta-a.png` și `qr-varianta-b.png` au 328×328 pixeli, inclusiv margini albe de câte 24 pixeli pentru tipărire. Nu tăia marginile albe.

## Verificarea locală

Poți deschide direct `index.html`. Pentru încărcarea bibliotecii QR este necesară o conexiune la internet. Comportamentul localStorage pentru `file://` depinde de browser; pentru verificarea contoarelor este preferabil un server HTTP local.

Dacă ai Python instalat, rulează din folderul proiectului:

```powershell
python -m http.server 8000
```

Deschide `http://localhost:8000/`. Serverul este doar pentru previzualizare; proiectul rămâne complet static. Un cod QR cu adresa `localhost` nu va deschide calculatorul standului de pe telefonul unui vizitator. La expoziție, folosește adresa publicată pe GitHub Pages.

## Ce se păstrează

În localStorage sunt scrise doar trei contoare numerice:

- `demo_phish_visits` — încărcări ale paginii cu formularul;
- `demo_decoy_visits` — încărcări ale meniului;
- `demo_phish_submits` — trimiteri ale formularului demonstrativ.

Valorile lipsă sau incorecte sunt afișate ca 0. Resetarea șterge numai aceste trei chei. Celelalte date ale browserului nu sunt afectate. Dacă browserul blochează localStorage, apare un mesaj explicativ, iar formularul permite în continuare trecerea la explicația simulării.

**Statisticile sunt locale:** calculatorul standului nu vede scanările de pe telefoanele vizitatorilor. Browsere diferite au contoare separate. Paginile cu aceeași origine folosesc același localStorage; depozitele GitHub Pages ale aceluiași proprietar, care folosesc aceleași chei, pot avea contoare comune. Nu există colectare centralizată, deoarece proiectul nu are backend.

## Formularul și confidențialitatea

La trimitere, codul apelează `preventDefault()`, mărește doar contorul de trimiteri, golește câmpurile și deschide `success.html`. JavaScript nu citește, nu păstrează și nu transmite valorile introduse. Câmpurile nu au atributul `name`; butonul devine activ numai după atașarea funcției care gestionează trimiterea. Cu JavaScript dezactivat, trimiterea nu este disponibilă.

Formularul are un avertisment explicit. Folosește numai date inventate, fără parole reale. Mesajul „Cuponul a fost trimis!” face parte din simulare. Nu se trimit emailuri; acest lucru este explicat pe pagina finală.

Singura dependență externă este qrcodejs 1.0.0, încărcată pe ecranul standului din `https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js`. Codurile sunt generate în browser, fără un serviciu extern de generare. Nu există cereri de rețea cu datele formularului sau instrumente de analiză a vizitatorilor.

## Verificarea înainte de expoziție

1. Deschide `booth.html`. Verifică ambele coduri QR și descarcă ambele imagini PNG.
2. Scanează-le cu camera telefonului: A deschide formularul, B deschide meniul. Păstrează marginile albe la tipărire.
3. În același browser, deschide formularul, completează date inventate, trimite-l, apoi vizitează meniul.
4. Deschide `admin.html`, verifică cele trei contoare și apasă „Resetează statisticile”. Valorile trebuie să devină 0.
5. Verifică pe telefon lizibilitatea textelor cu diacritice și vizibilitatea avertismentului de sub formular.

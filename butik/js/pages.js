import { sendMessage } from './data.js';
// Köpvillkor, integritet och kontakt för butiken.
export const COMPANY = { name: 'Techcom Consulting AB', orgnr: '', email: 'techcomconsultingab@gmail.com', returnAddress: '' };

const seller = () => `${COMPANY.name}${COMPANY.orgnr ? `, org.nr ${COMPANY.orgnr}` : ''}`;

export function termsView(el) {
  el.innerHTML = `<article class="doc">
    <h1>Köpvillkor</h1>
    <p>Gäller köp i Viktresans butik. Säljare är <b>${seller()}</b>, e-post <a href="mailto:${COMPANY.email}">${COMPANY.email}</a>.</p>

    <h2>Priser och betalning</h2>
    <p>Alla priser är i svenska kronor och inklusive 25 % moms. Fraktkostnaden visas i varukorgen innan du betalar. Du betalar med kort via vår betalpartner Stripe. Vi ser aldrig ditt kortnummer.</p>

    <h2>Leverans</h2>
    <p>Varorna skickas direkt från våra leverantörers lager. Leveranstiden står på varje produkt, oftast 5–12 arbetsdagar. Du får ett mejl med spårningsnummer när paketet har skickats. Blir en leverans försenad meddelar vi dig.</p>

    <h2 id="retur">Ångerrätt (14 dagar)</h2>
    <p>Du har rätt att ångra ditt köp inom 14 dagar från den dag du tog emot varan. Gör så här:</p>
    <ul>
      <li>Mejla oss på <a href="mailto:${COMPANY.email}">${COMPANY.email}</a> och skriv att du vill ångra köpet. Du kan också använda ångerblanketten längre ner.</li>
      <li>Vi svarar med var du skickar tillbaka varan${COMPANY.returnAddress ? ` (${COMPANY.returnAddress})` : ''}.</li>
      <li>Skicka varan inom 14 dagar efter att du ångrat dig. Du betalar returfrakten.</li>
      <li>Vi betalar tillbaka hela beloppet, även den ursprungliga frakten, senast 14 dagar efter att vi fått ditt besked. Vi får vänta med återbetalningen tills varan kommit tillbaka.</li>
    </ul>
    <p>Varan ska vara i väsentligen samma skick. Har den använts mer än nödvändigt för att undersöka den kan vi göra avdrag för värdeminskningen.</p>

    <h2 id="angerblankett">Ångerblankett</h2>
    <p>Kopiera texten, fyll i och mejla den till oss:</p>
    <p style="background:#F6F3F8;border-radius:12px;padding:14px;font-size:15px">Till ${seller()}, ${COMPANY.email}<br><br>
      Jag meddelar härmed att jag vill ångra mitt köp av följande vara/varor: …<br>
      Beställd den: … / Mottagen den: …<br>
      Ordernummer: …<br>
      Namn: …<br>Adress: …<br>Datum: …</p>

    <h2>Reklamation</h2>
    <p>Du har rätt att reklamera fel på en vara i tre år enligt konsumentköplagen. Kontakta oss så snart du upptäcker felet, gärna med en bild. Vi står för kostnaden för retur av felaktiga varor.</p>

    <h2>Tvister</h2>
    <p>Vi försöker alltid lösa problem tillsammans med dig. Om vi inte blir överens kan du vända dig till Allmänna reklamationsnämnden, <a href="https://www.arn.se" target="_blank" rel="noopener">arn.se</a>.</p>
  </article>`;
}

export function privacyView(el) {
  el.innerHTML = `<article class="doc">
    <h1>Integritet i butiken</h1>
    <p>${seller()} ansvarar för dina uppgifter när du handlar i butiken.</p>
    <h2>Vad vi sparar</h2>
    <ul>
      <li><b>Varukorgen</b> sparas bara i din egen webbläsare, inte hos oss.</li>
      <li><b>När du beställer</b> sparar vi namn, adress, e-post och telefon för att kunna leverera, ge kundservice och följa bokföringslagen (7 år).</li>
    </ul>
    <h2>Vem får uppgifterna</h2>
    <ul>
      <li><b>Leverantören</b> som skickar varan får namn och leveransadress.</li>
      <li><b>Stripe</b> hanterar betalningen. Vi ser aldrig ditt kortnummer.</li>
    </ul>
    <p>Vi säljer aldrig dina uppgifter. Du kan be om att få se, rätta eller ta bort dem genom att mejla <a href="mailto:${COMPANY.email}">${COMPANY.email}</a>. Du kan också klaga hos Integritetsskyddsmyndigheten, imy.se.</p>
    <p>Appen Viktresan har en egen <a href="/#/integritet">integritetspolicy</a>.</p>
  </article>`;
}

export function contactView(el) {
  el.innerHTML = `<article class="doc">
    <h1>Kontakt</h1>
    <p>Har du frågor om en beställning, en produkt eller appen? Skriv till oss här så svarar vi via e-post, oftast inom en arbetsdag.</p>
    <form class="cform" novalidate>
      <div class="cgrid">
        <label class="cf"><span>Ditt namn</span><input id="c-name" maxlength="60" autocomplete="name" required></label>
        <label class="cf"><span>Din e-post</span><input id="c-email" type="email" maxlength="120" autocomplete="email" inputmode="email" required></label>
      </div>
      <div class="cgrid">
        <label class="cf"><span>Det gäller</span><select id="c-topic">
          <option value="order">En beställning</option><option value="product">En produkt</option><option value="return">Ånger eller retur</option><option value="app">Appen</option><option value="other" selected>Något annat</option></select></label>
        <label class="cf"><span>Ordernummer (om du har)</span><input id="c-order" maxlength="40"></label>
      </div>
      <label class="cf"><span>Meddelande</span><textarea id="c-text" maxlength="2000" rows="6" required></textarea></label>
      <input id="c-web" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">
      <p class="cerr hidden" role="alert"></p>
      <button class="btn primary" type="submit">Skicka meddelande</button>
      <p class="muted small">Vi använder bara dina uppgifter för att svara dig. Läs mer under <a href="#/integritet">Integritet</a>.</p>
    </form>
    <div class="csent hidden"><div class="cok"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
      <h2>Tack! Vi har fått ditt meddelande.</h2><p>Vi svarar till din e-post så snart vi kan.</p></div>
    <h2>Företag</h2>
    <p>${seller()}</p>
  </article>`;
  const f = el.querySelector('.cform');
  const $ = (id) => el.querySelector('#' + id);
  const err = el.querySelector('.cerr');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fail = (t) => { err.textContent = t; err.classList.remove('hidden'); };
    err.classList.add('hidden');
    const m = { name: $('c-name').value.trim(), email: $('c-email').value.trim(), topic: $('c-topic').value, order: $('c-order').value.trim(), text: $('c-text').value.trim() };
    if (!m.name) return fail('Skriv ditt namn.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.email)) return fail('Skriv en riktig e-postadress, så vi kan svara dig.');
    if (!m.text) return fail('Skriv ett meddelande.');
    const btn = f.querySelector('button');
    btn.disabled = true; btn.textContent = 'Skickar…';
    try {
      if (!$('c-web').value) await sendMessage(m);
      f.classList.add('hidden'); el.querySelector('.csent').classList.remove('hidden');
    } catch {
      fail('Det gick inte att skicka. Kontrollera internet och försök igen.');
      btn.disabled = false; btn.textContent = 'Skicka meddelande';
    }
  });
}

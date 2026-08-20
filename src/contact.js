export function createContactPage() {
  const page = document.createElement('section');
  page.classList.add('inner-page', 'contact-page');

  const heading = document.createElement('div');
  heading.classList.add('page-heading');
  heading.innerHTML = '<p class="eyebrow">Come to the coast</p><h1>Find your table</h1><p>Walk-ins are welcome. Reservations are recommended for sunset.</p>';

  const details = document.createElement('div');
  details.classList.add('contact-details');
  details.innerHTML = `
    <div><span>Address</span><p>Paseo Marítimo 24<br>Torre del Mar, Málaga</p></div>
    <div><span>Hours</span><p>Tuesday–Sunday<br>13:00–23:30</p></div>
    <div><span>Reservations</span><p><a href="tel:+34952123456">+34 952 123 456</a><br><a href="mailto:hola@marymesa.es">hola@marymesa.es</a></p></div>
  `;

  const note = document.createElement('p');
  note.classList.add('contact-note');
  note.textContent = 'Sea view tables are assigned in order of reservation.';

  page.append(heading, details, note);
  return page;
}
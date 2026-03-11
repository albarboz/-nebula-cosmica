# Contact Form — Formspree Setup

The contact form currently shows a success message but doesn't send emails.
Follow these steps to make it send real emails to your inbox.

---

## Step 1 — Create a Formspree account

1. Go to https://formspree.io
2. Sign up with your email (free tier = 50 submissions/month)

## Step 2 — Create a new form

1. Click "New Form"
2. Name it "Nebula Cósmica Contact"
3. Set the email destination to your email address
4. Copy your Form ID (looks like `xpwzabcd`)

## Step 3 — Update index.html

Open `site/index.html`. Find this line:

```html
<form class="contact-form" id="contact-form" novalidate>
```

Change it to:

```html
<form class="contact-form" id="contact-form"
      action="https://formspree.io/f/YOUR-FORM-ID"
      method="POST">
```

Replace `YOUR-FORM-ID` with your actual ID from Step 2.

## Step 4 — Update main.js

Open `site/js/main.js`. Find the form handler section:

```javascript
form.addEventListener('submit', e => {
  e.preventDefault();
  // Replace with fetch() to your backend / Formspree / EmailJS
  form.style.display = 'none';
  success.style.display = 'block';
```

Replace the whole handler with:

```javascript
form.addEventListener('submit', async e => {
  e.preventDefault();
  const data = new FormData(form);
  const res  = await fetch(form.action, {
    method: 'POST',
    body: data,
    headers: { 'Accept': 'application/json' }
  });
  if (res.ok) {
    form.style.display = 'none';
    success.style.display = 'block';
    success.innerHTML = LANG[currentLang].formSuccess;
  } else {
    alert('Hubo un error. Por favor llama al 425-343-9538.');
  }
});
```

## Step 5 — Test it

1. Open the site in Live Server
2. Fill out the contact form
3. Submit
4. Check your email — you should receive the message within seconds

---

## Alternative: WhatsApp Direct Link

If you prefer WhatsApp over email, you can replace the form with a button:

```html
<a href="https://wa.me/14253439538?text=Hola!%20Me%20interesa%20conocer%20más%20sobre%20tus%20servicios."
   class="btn-primary" target="_blank">
  Escribir por WhatsApp
</a>
```

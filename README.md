# Preview Industries India

The existing website is now served by Django. Product descriptions and catalog entries are managed in Django admin; contact inquiries are stored there as well.

## Run locally

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Open `http://127.0.0.1:8000/` for the website and `http://127.0.0.1:8000/admin/` to manage products and review inquiries. Existing catalog products are added by the initial data migration. New products added, changed, or deactivated in admin are reflected in the catalog and inquiry form.

## WhatsApp click-to-chat

Set `WHATSAPP_BUSINESS_NUMBER` to the business number as digits including country code (for example `919876543210`), then restart Django. After the inquiry is saved, the confirmation page offers a WhatsApp link with the inquiry prefilled. The visitor must press Send in WhatsApp; click-to-chat does not silently send messages.

If the number is not configured, submissions are still saved and the confirmation page reports that WhatsApp is not configured. Do not use the example number as a real business contact.

## Admin password reset

Admin users can open `/admin/password_reset/` and request a reset using the email address on their admin account. During local development, reset emails are printed in the runserver terminal. For a deployed site, configure `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `EMAIL_USE_TLS`, and `DEFAULT_FROM_EMAIL`. If email delivery is unavailable, an administrator can also change the password from the Django admin user's change page.

## Deployment configuration

Set `DJANGO_SECRET_KEY` to a unique secret, `DJANGO_DEBUG=0`, and `DJANGO_ALLOWED_HOSTS` to the deployed hostnames. Run `python manage.py collectstatic` and use a production web server/database and HTTPS configuration for deployment.
# preview

// UI copy only. Service identifiers, storage keys and API values stay in English.
window.ChairLanguage = (() => {
const copy = `
ChairTime — Book a haircut|ChairTime — Reserva un corte|ChairTime — رزرو نوبت
ChairTime · Barber|ChairTime · Barbería|ChairTime · آرایشگر
ChairTime · Owner|ChairTime · Propietario|ChairTime · مدیر
Language|Idioma|زبان
Choose your|Elige a tu|آرایشگرت را
barber.|barbero.|انتخاب کن
Explore their work and choose from 50 cuts and services.|Explora sus trabajos y elige entre 50 cortes y servicios.|نمونه‌کارها را ببین و از بین ۵۰ مدل مو و خدمت انتخاب کن.
Barber sign in|Acceso para barberos|ورود آرایشگر
Shop owner|Dueño del local|ورود مدیر سالن
Previous barber|Barbero anterior|آرایشگر قبلی
Next barber|Siguiente barbero|آرایشگر بعدی
View {0}’s profile ↗|Ver perfil de {0} ↗|مشاهدهٔ پروفایل {0} ↖
Favorites|Favoritos|علاقه‌مندی‌ها
My profile|Mi perfil|پروفایل من
My appointments|Mis citas|نوبت‌های من
My appointments (|Mis citas (|نوبت‌های من (
Close bookings|Cerrar citas|بستن نوبت‌ها
Close|Cerrar|بستن
Portfolio|Portafolio|نمونه‌کارها
Quick booking|Reserva rápida|رزرو سریع
Style or service · Sample prices|Estilo o servicio · Precios de ejemplo|مدل مو یا خدمت · قیمت‌های نمونه
Booking nickname · Optional|Apodo para la reserva · Opcional|نام مستعار برای رزرو · اختیاری
Use a demo name|Usa un nombre de ejemplo|یک نام نمونه وارد کنید
Pay in person · Demo shop|Pago en persona · Local de prueba|پرداخت حضوری · سالن آزمایشی
Previous cut|Corte anterior|مدل قبلی
Next cut|Siguiente corte|مدل بعدی
Portfolio · 15 generated style examples|Portafolio · 15 ejemplos generados|نمونه‌کارها · ۱۵ تصویر نمونهٔ تولیدشده
Haircut previews|Vista previa de los cortes|پیش‌نمایش مدل‌ها
Choose {0}|Elegir {0}|انتخاب {0}
✓ Selected · {0}|✓ Seleccionado · {0}|✓ انتخاب‌شده · {0}
☎ Call Dr. Ray|☎ Llamar a Dr. Ray|☎ تماس با دکتر ری
☎ Call shop|☎ Llamar al local|☎ تماس با سالن
Number unavailable|Número no disponible|شماره در دسترس نیست
(demo)|(prueba)|(آزمایشی)
Checking availability…|Consultando disponibilidad…|در حال بررسی وقت‌های آزاد…
Fully booked for the next two weeks. Try another barber.|Sin horarios en las próximas dos semanas. Prueba con otro barbero.|تا دو هفتهٔ آینده وقت خالی نیست. آرایشگر دیگری را انتخاب کنید.
Choose a date and time|Elige fecha y hora|انتخاب تاریخ و ساعت
Next 14 days · Pacific time|Próximos 14 días · Hora del Pacífico|۱۴ روز آینده · به وقت اقیانوس آرام
Los Angeles · Pacific time|Los Ángeles · Hora del Pacífico|لس‌آنجلس · به وقت اقیانوس آرام
Wait for your reference photo to load or clear the file.|Espera a que se cargue la foto o elimina el archivo.|صبر کنید تا عکس بارگذاری شود یا فایل را حذف کنید.
Check the verification code or request another.|Revisa el código o solicita otro.|کد تأیید را بررسی کنید یا کد جدیدی بگیرید.
Availability or price changed. Refresh the page and choose again.|El precio o la disponibilidad cambió. Actualiza la página y vuelve a elegir.|قیمت یا وقت آزاد تغییر کرده است. صفحه را تازه کنید و دوباره انتخاب کنید.
Your text reminder is scheduled.|Tu recordatorio por SMS está programado.|پیامک یادآوری زمان‌بندی شد.
Booked, but the text reminder could not be scheduled.|Cita reservada, pero no se pudo programar el SMS.|نوبت ثبت شد اما یادآوری پیامکی تنظیم نشد.
Could not verify this booking. Check My appointments before trying again.|No se pudo verificar la reserva. Revisa Mis citas antes de volver a intentarlo.|رزرو تأیید نشد. پیش از تلاش دوباره، نوبت‌های من را بررسی کنید.
Retry loading availability|Volver a consultar horarios|بررسی دوبارهٔ وقت‌ها
Classic cuts|Cortes clásicos|مدل‌های کلاسیک
Texture & styling|Textura y peinado|بافت و حالت‌دهی
Fades & lineups|Degradados y perfiles|فید و خط‌گیری
Cut|Corte|کوتاهی مو
Buzz cut|Rapado|باز کات
Crew cut|Corte militar|کرو کات
Ivy League|Estilo Ivy League|آیوی لیگ
Side part|Raya al lado|فرق کج
Slick back|Peinado hacia atrás|مو به عقب
Pompadour|Pompadour|پمپادور
Quiff|Tupé|کویف
Scissor cut|Corte a tijera|کوتاهی با قیچی
Flat top|Corte plano|فلت تاپ
Caesar cut|Corte César|مدل سزار
Fades and tapers|Degradados y rebajados|فید و تیپر
Low fade|Degradado bajo|فید پایین
Mid fade|Degradado medio|فید متوسط
High fade|Degradado alto|فید بالا
Skin fade|Degradado al ras|اسکین فید
Drop fade|Degradado caído|دراپ فید
Burst fade|Degradado semicircular|برست فید
Temple fade|Degradado en las sienes|فید شقیقه
Curly fade|Degradado con rizos|فید موی فر
Taper fade|Degradado progresivo|تیپر فید
Low taper|Rebajado bajo|تیپر پایین
High taper|Rebajado alto|تیپر بالا
Wave taper|Rebajado con ondas|تیپر موج‌دار
Bald fade|Degradado a cero|فید صفر
Shadow fade|Degradado sombreado|فید سایه‌ای
Modern and textured|Modernos y con textura|مدل‌های مدرن و بافت‌دار
Textured crop|Crop con textura|کراپ بافت‌دار
French crop|Crop francés|کراپ فرانسوی
Modern mullet|Mullet moderno|مالت مدرن
Wolf cut|Corte lobo|وُلف کات
Undercut|Corte desconectado|آندرکات
Faux hawk|Falso mohicano|فاکس هاوک
Mohawk|Mohicano|موهاک
Curtains|Corte cortina|مدل پرده‌ای
Two-block cut|Corte en dos bloques|مدل دو بخشی
Messy fringe|Flequillo despeinado|چتری نامرتب
Bro flow|Melena natural|برو فلو
Afro shape-up|Perfilado afro|فرم‌دهی آفرو
Coil sponge cut|Rizos con esponja|فر اسفنجی
Curly layers|Rizos en capas|لایه‌های فر
Long layers|Capas largas|لایه‌های بلند
Bob|Corte bob|باب
Pixie cut|Corte pixie|پیکسی
Shag|Corte shag|شَگ
Grooming and extras|Arreglo y extras|اصلاح و خدمات اضافه
Cut + beard|Corte y barba|کوتاهی مو و ریش
Beard trim|Recorte de barba|مرتب کردن ریش
Hot towel shave|Afeitado con toalla caliente|اصلاح با حولهٔ گرم
Lineup|Perfilado|خط‌گیری
Head shave|Afeitado de cabeza|تراشیدن سر
Fade + beard|Degradado y barba|فید و ریش
Kids cut|Corte infantil|کوتاهی موی کودک
min|min|دقیقه
Open|Libre|آزاد
Fully booked|Sin cupo|پر
Today|Hoy|امروز
Previous month|Mes anterior|ماه قبل
Next month|Mes siguiente|ماه بعد
Available times|Horas disponibles|وقت‌های آزاد
Choose a date to see open slots.|Elige una fecha para ver los horarios.|برای دیدن وقت‌های آزاد تاریخ را انتخاب کنید.
Pick a day from the calendar.|Elige un día del calendario.|یک روز از تقویم انتخاب کنید.
No times are offered on this day.|No hay horarios para este día.|برای این روز وقتی ارائه نشده است.
Selected|Selección|انتخاب‌شده
No date yet|Sin fecha|تاریخ انتخاب نشده
Saving…|Guardando…|در حال ذخیره…
Confirm · Pay in person|Confirmar · Pagar en el local|تأیید · پرداخت حضوری
Demo booking confirmed|Reserva de prueba confirmada|رزرو آزمایشی تأیید شد
Open My appointments on this browser to add a calendar reminder, view your callback code if you provided a phone number, or cancel.|Abre Mis citas en este navegador para añadir un recordatorio, ver tu código de llamada si dejaste tu número o cancelar.|در همین مرورگر «نوبت‌های من» را باز کنید تا یادآور اضافه کنید، در صورت ثبت شماره کد تماس را ببینید یا نوبت را لغو کنید.
Ready for another booking.|Puedes reservar otra cita.|آمادهٔ رزرو نوبت بعدی
Service|Servicio|خدمت
Date|Fecha|تاریخ
Time|Hora|ساعت
Book another time|Reservar otra hora|رزرو وقت دیگر
AM|a. m.|ق.ظ
PM|p. m.|ب.ظ
Times on {0}|Horarios del {0}|ساعت‌های {0}
{0}, booked|{0}, reservado|{0}، رزروشده
{0}, fully booked|{0}, sin cupo|{0}، تکمیل ظرفیت
Selected {0}.|Selección: {0}.|انتخاب شد: {0}
Demo booking confirmed for {0} at {1}.|Reserva de prueba confirmada para el {0} a las {1}.|رزرو آزمایشی برای {0} ساعت {1} تأیید شد.
Cannot read saved bookings on this browser.|No se pueden leer las reservas de este navegador.|نوبت‌های ذخیره‌شده در این مرورگر قابل خواندن نیستند.
Could not cancel. Check the booking status and try again.|No se pudo cancelar. Revisa el estado e inténtalo de nuevo.|لغو انجام نشد. وضعیت نوبت را بررسی و دوباره تلاش کنید.
Current and past visits · Los Angeles time|Citas actuales y anteriores · Hora de Los Ángeles|نوبت‌های جاری و قبلی · به وقت لس‌آنجلس
No bookings yet|Aún no tienes citas|هنوز نوبتی ندارید
Choose a barber to book your first visit.|Elige un barbero para reservar tu primera cita.|برای رزرو اولین نوبت، آرایشگر خود را انتخاب کنید.
Checking…|Comprobando…|در حال بررسی…
Cancel|Cancelar|لغو
Reschedule|Cambiar fecha y hora|تغییر زمان
Book again|Volver a reservar|رزرو مجدد
Edit review|Editar reseña|ویرایش نظر
Rate visit|Calificar visita|امتیاز به این نوبت
Shop callback code|Código para la llamada del local|کد تأیید تماس سالن
Share only with the shop during verification.|Compártelo solo con el local al verificar tu número.|فقط هنگام تأیید شماره، کد را به سالن بدهید.
Add to calendar · 2h alert|Añadir al calendario · Aviso 2 h antes|افزودن به تقویم · هشدار ۲ ساعت قبل
Remove the event manually if you cancel.|Si cancelas, borra el evento manualmente.|در صورت لغو، رویداد را از تقویم حذف کنید.
Cancel this appointment?|¿Cancelar esta cita?|نوبت لغو شود؟
Keep|Conservar|حفظ نوبت
Yes, cancel|Sí, cancelar|بله، لغو شود
Upcoming total ·|Total de próximas citas ·|جمع نوبت‌های آینده ·
confirmed|confirmada|تأییدشده
cancelled|cancelada|لغوشده
completed|completada|انجام‌شده
no-show|ausente|عدم حضور
unverified|sin verificar|تأییدنشده
Book a visit|Reservar cita|رزرو نوبت
with|con|با
ChairTime demo. Pay in person.|Prueba de ChairTime. Paga en el local.|نسخهٔ آزمایشی ChairTime. پرداخت حضوری.
ChairTime appointment in two hours|Cita de ChairTime en dos horas|دو ساعت تا نوبت شما در ChairTime
Check your account code or try again.|Revisa tu código de cuenta o inténtalo de nuevo.|کد حساب را بررسی کنید یا دوباره تلاش کنید.
Customer account|Cuenta de cliente|حساب مشتری
First name|Nombre|نام
Mobile number|Número de móvil|شمارهٔ همراه
Default haircut preferences|Preferencias de corte habituales|ترجیحات همیشگی کوتاهی مو
These details fill in your next booking. You can edit them before confirming.|Estos datos se usarán en tu próxima reserva. Puedes editarlos antes de confirmar.|این اطلاعات در رزرو بعدی درج می‌شود. پیش از تأیید می‌توانید آن را تغییر دهید.
Save profile|Guardar perfil|ذخیرهٔ پروفایل
Sign out|Cerrar sesión|خروج
Private sign-in code|Código privado de acceso|کد خصوصی ورود
Save this code somewhere private. Use it to sign in on another device. Anyone with it can access your bookings.|Guarda este código en un lugar privado para entrar desde otro dispositivo. Quien lo tenga podrá ver tus reservas.|این کد را برای ورود از دستگاه دیگر در جای امن نگه دارید. هر کسی که کد را داشته باشد به رزروهای شما دسترسی دارد.
Save preferences, favorites and future visits across devices. You can still book as a guest. Guest bookings stay in this browser under guest mode.|Guarda preferencias, favoritos y citas futuras en todos tus dispositivos. También puedes reservar como invitado. Esas reservas solo estarán en este navegador en modo invitado.|ترجیحات، علاقه‌مندی‌ها و نوبت‌های آینده را در همهٔ دستگاه‌ها ذخیره کنید. به‌صورت مهمان هم می‌توانید رزرو کنید. رزرو مهمان فقط در همین مرورگر و در حالت مهمان می‌ماند.
Create free account|Crear cuenta gratis|ساخت حساب رایگان
Already registered?|¿Ya tienes cuenta?|قبلاً ثبت‌نام کرده‌اید؟
Sign in|Iniciar sesión|ورود
Keep your private code to sign back in. Sign out now?|Guarda tu código privado para volver a entrar. ¿Cerrar sesión?|کد خصوصی را برای ورود دوباره نگه دارید. خارج می‌شوید؟
Enter a US phone number.|Introduce un teléfono de EE. UU.|شماره تلفن آمریکا را وارد کنید.
Could not save favorite.|No se pudo guardar en favoritos.|ذخیره در علاقه‌مندی‌ها انجام نشد.
Tap a barber or haircut to book. Saved haircuts open with the barber selected on the home screen.|Toca un barbero o un corte para reservar. Los cortes guardados se abren con el barbero elegido en la pantalla de inicio.|برای رزرو روی آرایشگر یا مدل مو بزنید. مدل‌های ذخیره‌شده با آرایشگر انتخاب‌شده در صفحهٔ اصلی باز می‌شوند.
Open a barber’s profile and tap a heart to save a barber or haircut.|Abre el perfil de un barbero y toca el corazón para guardar al barbero o el corte.|پروفایل آرایشگر را باز کنید و برای ذخیرهٔ آرایشگر یا مدل مو روی قلب بزنید.
Haircut notes & reference photo|Notas y foto de referencia|توضیحات و عکس مدل مو
Shared with your barber|Tu barbero verá esta información|آرایشگر شما این اطلاعات را می‌بیند
Short sides, keep the length on top|Lados cortos, dejar el largo arriba|کناره‌ها کوتاه، بالای مو بلند بماند
Reference photo|Foto de referencia|عکس نمونه
Haircut reference|Referencia del corte|نمونهٔ مدل مو
reviews|reseñas|نظر
Review your visit|Reseña de tu visita|نظر دربارهٔ نوبت
Rating|Calificación|امتیاز
stars|estrellas|ستاره
Public review · Please leave out personal details|Reseña pública · Omite los datos personales|نظر عمومی · اطلاعات شخصی ننویسید
Publish review|Publicar reseña|انتشار نظر
Only completed appointments can be reviewed.|Solo puedes valorar citas completadas.|فقط برای نوبت انجام‌شده می‌توانید نظر بدهید.
Reconnect|Volver a conectar|اتصال مجدد
Reload barber profiles|Recargar perfiles|بارگذاری مجدد پروفایل‌ها
Choose an image under 15 MB.|Elige una imagen de menos de 15 MB.|عکس کوچک‌تر از ۱۵ مگابایت انتخاب کنید.
Please try a smaller photo.|Prueba con una foto más pequeña.|عکس کوچک‌تری انتخاب کنید.
Your original time stays reserved until the new time is confirmed.|Tu horario original se mantiene hasta confirmar el nuevo.|تا تأیید زمان جدید، نوبت قبلی شما محفوظ است.
Checking times…|Consultando horarios…|در حال بررسی ساعت‌ها…
open|libres|آزاد
Move to {0} at {1} Pacific?|¿Cambiar al {0} a las {1}, hora del Pacífico?|نوبت به {0} ساعت {1} به وقت اقیانوس آرام تغییر کند؟
Appointment moved. Replace any calendar reminder with the new date.|Cita modificada. Actualiza el recordatorio del calendario.|زمان نوبت تغییر کرد. یادآور تقویم را به‌روز کنید.
Could not move this visit. Refresh and check availability.|No se pudo cambiar la cita. Actualiza y revisa los horarios.|تغییر نوبت انجام نشد. صفحه را تازه و وقت‌ها را بررسی کنید.
No other openings in the next two weeks.|No hay otros horarios en las próximas dos semanas.|در دو هفتهٔ آینده وقت آزاد دیگری نیست.
Unable to load times.|No se pudieron cargar los horarios.|بارگذاری ساعت‌ها ممکن نشد.
Contact details · Optional|Datos de contacto · Opcional|اطلاعات تماس · اختیاری
For appointment updates only. The owner and verified barber can see these details until completion or cancellation. Use sample details for this demo.|Solo para avisos de la cita. El dueño y el barbero verificado pueden ver estos datos hasta completar o cancelar la cita. Usa datos de prueba.|فقط برای اطلاع‌رسانی نوبت. مدیر و آرایشگر تأییدشده تا پایان یا لغو نوبت این اطلاعات را می‌بینند. در این نسخهٔ آزمایشی اطلاعات نمونه وارد کنید.
US mobile|Móvil de EE. UU.|شماره همراه آمریکا
Text verification code|Enviar código por SMS|ارسال پیامک تأیید
Verification code|Código de verificación|کد تأیید
Send one reminder by text two hours before my appointment. Message and data rates may apply. Reply STOP to opt out.|Envíenme un SMS dos horas antes de la cita. Pueden aplicarse tarifas de mensajes y datos. Responde STOP para cancelar.|دو ساعت پیش از نوبت یک پیامک یادآوری بفرستید. ممکن است هزینهٔ پیامک و اینترنت اعمال شود. برای لغو، STOP بفرستید.
The shop may text me a reminder for this visit after verifying my number. Carrier rates may apply.|El local puede enviarme un recordatorio por SMS tras verificar mi número. Mi operador podría cobrar tarifas.|سالن می‌تواند پس از تأیید شماره برای این نوبت پیامک یادآوری بفرستد. ممکن است اپراتور هزینه دریافت کند.
No automated texts. If you leave a number, the shop can call to verify it. Find your code under My appointments.|No hay SMS automáticos. Si dejas tu número, el local puede llamarte para verificarlo. Tu código está en Mis citas.|پیامک خودکار ارسال نمی‌شود. اگر شماره بدهید، سالن می‌تواند برای تأیید تماس بگیرد. کد در «نوبت‌های من» است.
If you enter a mobile number, request a verification code. Message rates may apply.|Si introduces un móvil, pide un código de verificación. El SMS puede tener costo.|در صورت درج شمارهٔ همراه کد تأیید بگیرید. پیامک ممکن است هزینه داشته باشد.
Enter a US mobile number.|Introduce un móvil de EE. UU.|شمارهٔ همراه آمریکا را وارد کنید.
Code sent. Enter it before confirming.|Código enviado. Introdúcelo antes de confirmar.|کد ارسال شد. پیش از تأیید آن را وارد کنید.
Could not send. Wait a minute and try again.|No se pudo enviar. Espera un minuto y vuelve a intentarlo.|ارسال نشد. یک دقیقه صبر و دوباره تلاش کنید.
Connection failed.|Falló la conexión.|اتصال برقرار نشد.
Check your mobile number and any required verification code.|Revisa tu móvil y el código de verificación si se requiere.|شمارهٔ همراه و کد تأیید لازم را بررسی کنید.
Customer view|Vista de cliente|صفحهٔ مشتری
BARBER PORTAL|ACCESO PARA BARBEROS|ورود آرایشگر
Your schedule|Tu agenda|برنامهٔ شما
Enter your private code for full access. Demo phone codes only show the schedule and manage time blocks.|Introduce tu código privado para tener acceso completo. Los códigos telefónicos de prueba solo permiten ver la agenda y bloquear o liberar horas.|برای دسترسی کامل کد خصوصی را وارد کنید. با کدهای تلفنی آزمایشی فقط می‌توانید برنامه را ببینید و ساعت‌ها را ببندید یا باز کنید.
Barber|Barbero|آرایشگر
Choose your name|Elige tu nombre|نام خود را انتخاب کنید
Private code|Código privado|کد خصوصی
Sign in →|Iniciar sesión →|ورود ←
Shop owner sign in|Acceso del dueño|ورود مدیر سالن
BARBER DASHBOARD|PANEL DEL BARBERO|پنل آرایشگر
SHOP OWNER|DUEÑO DEL LOCAL|مدیر سالن
Shop overview|Resumen del local|نمای کلی سالن
Manage the team’s schedules and track in-person payments.|Administra las agendas del equipo y controla los pagos en persona.|برنامهٔ تیم را مدیریت و پرداخت‌های حضوری را پیگیری کنید.
Owner access code|Código de acceso del dueño|کد ورود مدیر
Private owner code|Código privado del dueño|کد خصوصی مدیر
OWNER DASHBOARD|PANEL DEL DUEÑO|پنل مدیر
Enable push alerts|Activar notificaciones|فعال کردن اعلان‌ها
Opt in on a personal device for new booking alerts.|Activa los avisos de nuevas citas en tu dispositivo personal.|اعلان نوبت‌های جدید را روی دستگاه شخصی خود فعال کنید.
Upcoming|Próximas|پیش رو
History|Historial|سوابق
Choose date|Elegir fecha|انتخاب تاریخ
Los Angeles · Pacific time · All payments are handled in person. Totals use appointment dates and exclude tips. Demo shop.|Los Ángeles · Hora del Pacífico · Todos los pagos son presenciales. Los totales se basan en las fechas de las citas y no incluyen propinas. Local de prueba.|لس‌آنجلس · به وقت اقیانوس آرام · همهٔ پرداخت‌ها حضوری است. مبالغ بر اساس تاریخ نوبت و بدون انعام محاسبه می‌شوند. سالن آزمایشی.
Mark paid in person|Marcar como pagado en el local|ثبت پرداخت حضوری
Undo paid|Deshacer pago registrado|لغو ثبت پرداخت
Complete|Completar|اتمام نوبت
Block|Bloquear|بستن
Reopen|Liberar|باز کردن
received at the shop|recibidos en el local|در سالن دریافت شد
Visit history · All time|Historial · Todo el período|سوابق نوبت‌ها · همهٔ تاریخ‌ها
Upcoming appointments|Próximas citas|نوبت‌های پیش رو
All barbers|Todos los barberos|همهٔ آرایشگرها
visits|visitas|نوبت
Booked value|Valor de las reservas|ارزش رزروها
Visits|Visitas|نوبت‌ها
Next visit|Próxima cita|نوبت بعدی
Paid in person|Pagado en el local|پرداخت حضوری
Unpaid · completed|Completadas sin pagar|انجام‌شده و پرداخت‌نشده
Service total|Total de servicios|جمع خدمات
Completed|Completadas|انجام‌شده
This month|Este mes|این ماه
Paid visits|Citas pagadas|نوبت‌های پرداخت‌شده
Scheduled|Programadas|رزروشده
Open slots|Horas libres|وقت‌های آزاد
Availability|Disponibilidad|وقت‌های آزاد
Select a barber above to edit time slots.|Selecciona un barbero arriba para editar horarios.|برای ویرایش ساعت‌ها از بالا یک آرایشگر را انتخاب کنید.
Tap an open time to block it or a blocked time to reopen it. Booked times are locked.|Toca una hora libre para bloquearla o una bloqueada para liberarla. Las horas reservadas no se pueden cambiar aquí.|روی وقت آزاد بزنید تا بسته شود یا روی وقت بسته بزنید تا آزاد شود. وقت‌های رزروشده قفل‌اند.
Blocked|Bloqueado|بسته
Booked|Reservado|رزروشده
No completed visits yet.|Todavía no hay citas completadas.|هنوز نوبت انجام‌شده‌ای نیست.
No appointments in this view.|No hay citas en esta vista.|در این بخش نوبتی نیست.
Guest|Invitado|مهمان
Verified|Verificado|تأییدشده
Confirmed by shop|Confirmado por el local|تأیید سالن
Unverified|Sin verificar|تأییدنشده
Prepare reminder text|Preparar SMS de recordatorio|آماده کردن پیامک یادآوری
Open Messages|Abrir mensajes|باز کردن پیام‌ها
Review before sending. Carrier rates may apply.|Revisa antes de enviar. Pueden aplicarse tarifas.|پیش از ارسال بررسی کنید. ممکن است هزینه داشته باشد.
Verify by call|Verificar por llamada|تأیید تلفنی
Call the listed number first. Ask for the six-digit code under My appointments.|Llama primero al número indicado y pide el código de seis dígitos de Mis citas.|ابتدا با شمارهٔ درج‌شده تماس بگیرید و کد شش‌رقمی «نوبت‌های من» را بخواهید.
Completed · Unpaid|Completada · Sin pagar|انجام‌شده · پرداخت‌نشده
Confirmed|Confirmada|تأییدشده
No-show|Ausente|عدم حضور
Move|Cambiar hora|تغییر زمان
Mark this visit as missed?|¿Marcar esta cita como ausencia?|عدم حضور ثبت شود؟
Check your sign-in details.|Revisa tus datos de acceso.|اطلاعات ورود را بررسی کنید.
New booking|Nueva reserva|رزرو جدید
Check the code and wait 10 seconds before retrying.|Revisa el código y espera 10 segundos antes de reintentar.|کد را بررسی کنید و ۱۰ ثانیه صبر کنید.
Could not apply that change. Check the refreshed schedule.|No se pudo aplicar el cambio. Revisa la agenda actualizada.|تغییر انجام نشد. برنامهٔ به‌روز را بررسی کنید.
Could not sync. Check your connection and refresh.|No se pudo sincronizar. Revisa tu conexión y actualiza.|همگام‌سازی انجام نشد. اتصال را بررسی و صفحه را تازه کنید.
Select your name and verify your registered mobile number.|Elige tu nombre y verifica el móvil registrado.|نام را انتخاب و شمارهٔ همراه ثبت‌شده را تأیید کنید.
Text sign-in code|Enviar código de acceso|ارسال پیامک ورود
Verify and sign in|Verificar y entrar|تأیید و ورود
Enter your code.|Introduce tu código.|کد را وارد کنید.
Check your number or code and try again.|Revisa tu número o código y vuelve a intentarlo.|شماره یا کد را بررسی و دوباره تلاش کنید.
Sign in with your private barber code to edit your profile.|Entra con tu código privado de barbero para editar el perfil.|برای ویرایش پروفایل با کد خصوصی آرایشگر وارد شوید.
My barber profile|Mi perfil de barbero|پروفایل آرایشگری من
Name|Nombre|نام
Specialty|Especialidad|تخصص
Profile photo & portfolio|Foto de perfil y portafolio|عکس پروفایل و نمونه‌کارها
Upload photos you have permission to publish. Images are cropped square.|Sube fotos que tengas permiso de publicar. Se recortan en formato cuadrado.|عکس‌هایی را بارگذاری کنید که اجازهٔ انتشارشان را دارید. عکس‌ها به شکل مربع برش می‌خورند.
Profile|Perfil|پروفایل
Profile photo|Foto de perfil|عکس پروفایل
Portfolio haircut|Corte del portafolio|مدل موی نمونه‌کار
Add up to six photos|Añade hasta seis fotos|حداکثر شش عکس اضافه کنید
Hours, lunch & vacation|Horario, descanso y vacaciones|ساعت کار، ناهار و مرخصی
Pacific time · One-hour slots. Existing appointments are preserved.|Hora del Pacífico · Citas de una hora. Se conservan las citas existentes.|به وقت اقیانوس آرام · نوبت‌های یک‌ساعته. نوبت‌های فعلی حفظ می‌شوند.
First appointment|Primera cita|اولین نوبت
Closing time|Hora de cierre|ساعت پایان کار
Lunch break|Descanso para comer|زمان ناهار
None|Ninguno|ندارد
Vacation starts|Inicio de vacaciones|شروع مرخصی
Last day away|Último día de vacaciones|آخرین روز مرخصی
Service prices · USD|Precios · USD|قیمت خدمات · دلار آمریکا
New prices apply to future bookings.|Los nuevos precios se aplican a reservas futuras.|قیمت‌های جدید برای رزروهای آینده اعمال می‌شوند.
Save changes|Guardar cambios|ذخیرهٔ تغییرات
Remove|Eliminar|حذف
Remove a photo first.|Primero elimina una foto.|ابتدا یک عکس حذف کنید.
Mon|Lun|دوشنبه
Tue|Mar|سه‌شنبه
Wed|Mié|چهارشنبه
Thu|Jue|پنجشنبه
Fri|Vie|جمعه
Sat|Sáb|شنبه
Sun|Dom|یکشنبه
Check your name, hours, lunch time, vacation dates and whole-dollar prices ($1–999).|Verifica el nombre, horario, descanso, vacaciones y precios en dólares enteros ($1–999).|نام، ساعات کار، ناهار، تاریخ‌های مرخصی و قیمت‌های صحیح از ۱ تا ۹۹۹ دلار را بررسی کنید.
No open times today.|No hay horarios libres hoy.|امروز وقت خالی نیست.
Walk-in · Today|Sin cita · Hoy|مراجعهٔ حضوری · امروز
Nickname|Apodo|نام مستعار
Open time|Hora libre|وقت آزاد
Add walk-in|Añadir sin cita|ثبت مراجعهٔ حضوری
Walk-in|Sin cita|بدون نوبت
Use your private barber code to open client history.|Usa tu código privado para ver el historial de clientes.|برای دیدن سوابق مشتریان از کد خصوصی آرایشگر استفاده کنید.
Clients|Clientes|مشتریان
Visits are grouped by customer account. Guest visits stay separate.|Las visitas se agrupan por cuenta. Las de invitados se muestran por separado.|نوبت‌ها بر اساس حساب مشتری گروه‌بندی می‌شوند. نوبت‌های مهمان جدا هستند.
Demo schedule · Sign in with a private code for full access.|Agenda de prueba · Entra con tu código privado para el acceso completo.|برنامهٔ آزمایشی · برای دسترسی کامل با کد خصوصی وارد شوید.
Share link|Compartir enlace|اشتراک لینک
Personal booking link|Enlace personal de reservas|لینک شخصی رزرو
Dashboard alerts are on. For iPhone push alerts, add this page to your Home Screen and open it there.|Avisos del panel activos. En iPhone, añade la página a la pantalla de inicio y ábrela desde allí para recibir notificaciones.|اعلان‌های پنل فعال است. در آیفون صفحه را به صفحهٔ اصلی اضافه و از آنجا باز کنید.
Test push|Probar notificaciones|آزمایش اعلان
Push received on this device.|Aviso recibido en este dispositivo.|اعلان روی این دستگاه دریافت شد.
Waiting for this device to receive the test…|Esperando el aviso de prueba…|منتظر دریافت اعلان آزمایشی…
Enable push alerts again on this device.|Reactiva las notificaciones en este dispositivo.|اعلان‌ها را روی این دستگاه دوباره فعال کنید.
Wait 15 seconds before testing again.|Espera 15 segundos antes de repetir la prueba.|برای آزمایش دوباره ۱۵ ثانیه صبر کنید.
Test failed. Turn alerts off and enable them again.|Falló la prueba. Desactiva y reactiva los avisos.|آزمایش ناموفق بود. اعلان‌ها را خاموش و دوباره فعال کنید.
Push service accepted the test. Delivery on this device is still unconfirmed.|Prueba aceptada por el servicio. Aún no se confirmó la entrega en este dispositivo.|سرویس اعلان آزمایش را پذیرفت. دریافت روی این دستگاه هنوز تأیید نشده است.
Turn off push alerts|Desactivar notificaciones|خاموش کردن اعلان‌ها
Allow notifications in your browser settings.|Permite notificaciones en los ajustes del navegador.|در تنظیمات مرورگر، اجازهٔ اعلان بدهید.
Push unavailable on this browser. Try Safari, Chrome or Firefox.|Notificaciones no disponibles. Prueba Safari, Chrome o Firefox.|این مرورگر از اعلان پشتیبانی نمی‌کند. سافاری، کروم یا فایرفاکس را امتحان کنید.
Push alerts off.|Notificaciones desactivadas.|اعلان‌ها خاموش شد.
New bookings will notify this device, even when signed out.|Recibirás avisos de nuevas reservas en este dispositivo incluso al cerrar sesión.|حتی پس از خروج، اعلان رزروهای جدید روی این دستگاه دریافت می‌شود.
ChairTime reminder: Your visit with {0} is booked for {1} at {2} Pacific. Pay at the shop.|Recordatorio de ChairTime: Tu cita con {0} es el {1} a las {2}, hora del Pacífico. Paga en el local.|یادآوری ChairTime: نوبت شما با {0} برای {1} ساعت {2} به وقت اقیانوس آرام است. پرداخت در سالن انجام می‌شود.
`.trim().split('\n').map(line=>line.split('|'))

const catalog=new Map(copy.map(row=>[row[0],row]))
const locales={en:'en-US',es:'es-US',fa:'fa-IR-u-ca-gregory'}
const picker=document.getElementById('language')
let lang=localStorage.getItem('chairLanguage')
if(!Object.hasOwn(locales,lang))lang='en'
function tr(key,...args){
 const value=catalog.get(key)?.[lang==='es'?1:lang==='fa'?2:0]??key
 return value.replace(/\{(\d+)\}/g,(_,i)=>args[i]??'')
}
function translate(s){
 if(lang==='en'||!s)return s
 if(catalog.has(s))return tr(s)
 let m
 if((m=s.match(/^View (.+)’s profile ↗$/)))return tr('View {0}’s profile ↗',m[1])
 if((m=s.match(/^(♡ |♥ |✓ Selected · |Choose )(.+)$/))){
  if(m[1].length===2)return m[1]+tr(m[2])
  return tr(m[1]+'{0}',tr(m[2]))
 }
 if((m=s.match(/^(.+) — (\$\d+)$/)))return tr(m[1])+' — '+m[2]
 if((m=s.match(/^Times on (.+)$/)))return tr('Times on {0}',m[1])
 if((m=s.match(/^(.+), (booked|fully booked)$/)))return tr('{0}, '+m[2],translate(m[1]))
 if((m=s.match(/^Selected (.+)\.$/)))return tr('Selected {0}.',translate(m[1]))
 if((m=s.match(/^Demo booking confirmed for (.+) at (.+)\.$/)))return tr('Demo booking confirmed for {0} at {1}.',m[1],translate(m[2]))
 if(s.includes(' · '))return s.split(' · ').map(translate).join(' · ')
 if((m=s.match(/^(\d+) (AM|PM|visits|open|stars|reviews)$/))){
  const word=lang==='es'&&m[1]==='1'?({visits:'visita',open:'libre',stars:'estrella',reviews:'reseña'}[m[2]]||tr(m[2])):tr(m[2])
  return m[1]+' '+word
 }
 if(s.startsWith('· '))return '· '+translate(s.slice(2))
 if(s.endsWith(' (demo)'))return s.slice(0,-6)+tr('(demo)')
 return s
}
// Retain the source labels so language changes never require reloading or signing out.
const originals=new WeakMap()
const attrs=['aria-label','placeholder','alt','label']
function render(node,attr){
 const value=attr?node.getAttribute(attr):node.data
 if(!value?.trim())return
 let record=originals.get(node)
 if(!record)originals.set(node,record=new Map())
 const last=record.get(attr)
 const source=last?.out===value?last.source:value
 const out=source.replace(/\S[\s\S]*\S|\S/,s=>translate(s))
 record.set(attr,{source,out})
 if(out!==value){
  if(attr)node.setAttribute(attr,out)
  else node.data=out
 }
}
function localize(node){
 if(node.nodeType===3){
  if(!node.parentElement?.closest('style,script,code,textarea,[translate=no],#ratingList p,.meta p,#who option:not([value=""])'))render(node)
 }else if(node.nodeType===1){
  for(const a of attrs)if(node.hasAttribute(a))render(node,a)
 }
}
function scan(root){
 localize(root)
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT)
 while(walker.nextNode())localize(walker.currentNode)
}
function watch(root){
 scan(root)
 const observer=new MutationObserver(records=>{
  for(const r of records){
   if(r.type==='childList')r.addedNodes.forEach(scan)
   else localize(r.target)
  }
 })
 observer.observe(root,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:attrs})
 return ()=>observer.disconnect()
}
function apply(){
 document.documentElement.lang=lang
 document.documentElement.dir=lang==='fa'?'rtl':'ltr'
 picker.value=lang
 picker.setAttribute('aria-label',tr('Language'))
 if('caches' in window&&location.pathname.match(/^\/(barber|owner)/))
  caches.open('staff-route').then(c=>c.put('/language',new Response(lang))).catch(()=>{})
}
apply()
watch(document.documentElement)
picker.onchange=()=>{
 lang=picker.value
 localStorage.setItem('chairLanguage',lang)
 apply()
 scan(document.documentElement)
 window.dispatchEvent(new Event('chair-language'))
}
return {tr,translate,watch,get locale(){return locales[lang]}}
})()


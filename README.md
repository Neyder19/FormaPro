# Creador de formularios en línea con enlace personalizado, banner, logos, redes sociales, secciones y tratamiento de datos. Exporta a Excel y genera código QR. Por INTEGRA TI.

## FormaPro es un creador de formularios web, como Google Forms o Microsoft Forms, pero con tu propia marca. Cada formulario tiene su enlace personalizado y se adapta a empresas, público general, niños, políticos y fundaciones, con colores, banner, logos y estilos propios.

Permite varios tipos de pregunta (texto, opciones, casillas, listas, escalas, estrellas, fechas y más), opciones en botones, preguntas condicionales, secciones con barra de progreso y una aceptación obligatoria de tratamiento de datos. Cada formulario puede cerrar con redes sociales, logos y un mensaje final.

También ofrece vista previa en computador y celular, fecha límite y límite de respuestas, código QR para compartir, gráficas de resultados y exportación a Excel o CSV. Desarrollado por INTEGRA TI.

## 1. Subir a GitHub Pages
1. Crea un repositorio en github.com y sube `index.html` y este `README.md`.
2. **Settings → Pages**: rama `main`, carpeta `/ (root)`.
3. Tu página queda en `https://TU-USUARIO.github.io/TU-REPO/`. Cada formulario tiene su enlace: `.../#/f/nombre-del-enlace`.

Sin configurar Supabase todo se guarda solo en tu navegador (sirve para probar, sin inicio de sesión).

## 2. Cuentas, formularios y respuestas (Supabase, gratis)
1. Crea un proyecto en supabase.com → **SQL Editor** → ejecuta (si ya habías ejecutado el SQL anterior, antes corre `drop table forms, responses;`):
```sql
create table forms(slug text primary key,owner uuid not null default auth.uid(),data jsonb);
create table responses(id bigserial primary key,slug text,data jsonb,created_at timestamptz default now());
alter table forms enable row level security; alter table responses enable row level security;
create policy "ver" on forms for select using(true);
create policy "crear" on forms for insert with check(owner=auth.uid());
create policy "editar" on forms for update using(owner=auth.uid());
create policy "borrar" on forms for delete using(owner=auth.uid());
create policy "enviar" on responses for insert with check(true);
create policy "leer" on responses for select using(exists(select 1 from forms f where f.slug=responses.slug and f.owner=auth.uid()));
create function resp_count(s text) returns int language sql security definer as $$ select count(*)::int from responses where slug=s $$;
```
2. **Project Settings → API**: copia la *Project URL* y la clave *anon public* en `SB_URL` y `SB_KEY` (inicio del script de `index.html`).
3. **Authentication → Providers → Email**: deja activo el correo. Si quieres que entren sin confirmar el correo, desactiva "Confirm email".

Cada persona ve y edita solo sus formularios y respuestas; quien responde solo ve el formulario.

## 3. Enviar respuestas a Google Sheets
1. En una hoja: **Extensiones → Apps Script** → pega:
```js
function doPost(e){const d=JSON.parse(e.postData.contents),s=SpreadsheetApp.getActiveSheet();
if(s.getLastRow()==0)s.appendRow(['Fecha',...Object.keys(d)]);
s.appendRow([new Date(),...Object.values(d)]);return ContentService.createTextOutput('ok')}
```
2. **Implementar → Nueva implementación → Aplicación web**, acceso *Cualquier usuario*. Pega la URL en el campo "Enlace de Google Sheets" del formulario.

## 4. Marca
Cambia el nombre en `const BRAND='...'` al inicio del script.

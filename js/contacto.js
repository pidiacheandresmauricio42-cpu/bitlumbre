const formulario = document.querySelector('#contact-form');

if (formulario) {
    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        if (!formulario.reportValidity()) {
            return;
        }

        const datos = new FormData(formulario);
        const nombre = String(datos.get('nombre') || '').trim();
        const correo = String(datos.get('correo') || '').trim();
        const asunto = String(datos.get('asunto') || 'Consulta desde BitLumbre').trim();
        const mensaje = String(datos.get('mensaje') || '').trim();

        const contenido = [
            `Nombre: ${nombre}`,
            `Correo para responder: ${correo}`,
            '',
            'Consulta:',
            mensaje
        ].join('\n');

        const parametros = new URLSearchParams({
            view: 'cm',
            fs: '1',
            to: 'tecno.ontacto@gmail.com',
            su: asunto,
            body: contenido
        });

        const urlGmail = `https://mail.google.com/mail/?${parametros.toString()}`;
        const ventana = window.open(urlGmail, '_blank');

        if (ventana) {
            ventana.opener = null;
        } else {
            window.location.href = urlGmail;
        }
    });
}

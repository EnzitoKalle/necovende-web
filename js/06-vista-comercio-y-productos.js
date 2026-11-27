    function obtenerIconoSVGRed(tipo) {
      if (tipo === 'instagram') {
        return `<svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`;
      }
      if (tipo === 'facebook') {
        return `<svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/></svg>`;
      }
      if (tipo === 'whatsapp') {
        return `<svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>`;
      }
      return `<svg class="w-4 h-4 stroke-current fill-none" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><path d="M2 12h20"/></svg>`;
    }

    function generarBotonesRedesSociales(redesArr, plan) {
      if (plan === 'gratis') return '';
      if (!redesArr || !Array.isArray(redesArr) || redesArr.length === 0) return '';
      
      let limiteLinks = (plan === 'pro') ? 1 : 3;
      let redesFiltradas = redesArr.slice(0, limiteLinks);

      let html = `<div class="flex items-center gap-2 flex-wrap pt-1">`;
      
      redesFiltradas.forEach(item => {
        if (!item || !item.url) return;
        let urlFinal = item.url.startsWith('http') ? item.url : `https://${item.url}`;
        let claseColor = 'btn-net-web';
        let nombreRed = 'Sitio Web';

        if (item.tipo === 'instagram') {
          claseColor = 'btn-net-instagram';
          nombreRed = 'Instagram';
        } else if (item.tipo === 'facebook') {
          claseColor = 'btn-net-facebook';
          nombreRed = 'Facebook';
        } else if (item.tipo === 'whatsapp') {
          claseColor = 'btn-net-whatsapp';
          nombreRed = 'WhatsApp';
        }

        const iconSvg = obtenerIconoSVGRed(item.tipo);

        html += `
          <a href="${esc(urlFinal)}" target="_blank" rel="noopener noreferrer" class="${claseColor} text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-2 shadow-sm active:scale-95">
            ${iconSvg} <span>${nombreRed}</span>
          </a>
        `;
      });

      html += `</div>`;
      return html;
    }

    function mostrarCatalogoNoDisponible() {
      document.getElementById('vista-inicio').classList.add('hidden');
      document.getElementById('vista-comercio').classList.remove('hidden');
      document.getElementById('detalle-comercio-header').innerHTML = '<div class="p-10 text-center space-y-2"><p class="text-sm font-black text-slate-800">Este cat\u00e1logo no est\u00e1 disponible</p><p class="text-xs text-slate-500">Puede que el comercio est\u00e9 pausado o que el link no sea correcto.</p></div>';
      document.getElementById('productos-container').innerHTML = '';
    }

    async function abrirVistaComercio(identificador, cambiarUrl = true) {
      const objetivo = comerciosGlobales.find(c => c.slug === identificador || String(c.id) === String(identificador));
      if (!objetivo) return;
      if (modoEstrictoEnlace && comercioBloqueadoId && String(objetivo.id) !== String(comercioBloqueadoId)) return;
      if (objetivo.activo !== true && !(usuarioActual && (objetivo.user_id === usuarioActual.id || esAdministrador()))) {
        if (modoEstrictoEnlace) mostrarCatalogoNoDisponible();
        else alert('Este comercio no est\u00e1 disponible por el momento.');
        return;
      }
      comercioActivo = objetivo;

      const slugOId = comercioActivo.slug || comercioActivo.id;
      if (cambiarUrl) window.history.pushState({ vistaComercio: true }, '', `${window.location.pathname}?comercio=${slugOId}`);

      const { data: prods } = await _supabase
        .from('productos')
        .select('*')
        .eq('comercio_id', comercioActivo.id)
        .order('orden', { ascending: true })
        .order('id', { ascending: true });   // desempate fijo para que el orden no cambie entre cargas

      comercioActivo.productos = prods || [];
      try {
        const _esDuenioVisita = usuarioActual && comercioActivo.user_id === usuarioActual.id;
        const _kVis = 'necovende_vis_' + comercioActivo.id;
        if (!_esDuenioVisita && !sessionStorage.getItem(_kVis)) {
          sessionStorage.setItem(_kVis, '1');
          _supabase.from('visitas_comercio').insert({ comercio_id: comercioActivo.id }).then(() => {});
        }
      } catch (e) {}

      const inputSearchComercio = document.getElementById('input-buscar-comercio');
      if (inputSearchComercio) inputSearchComercio.value = '';

      const esDuenio = usuarioActual && comercioActivo.user_id === usuarioActual.id;
      const abierto = estaAbierto(comercioActivo);
      const esFav = obtenerFavoritos().includes(comercioActivo.id);
      const likesCount = comercioActivo.likes_count || 0;
      const ofreceEnvios = Boolean(comercioActivo.hace_envios || comercioActivo.envio_gratis);

      const plan = comercioActivo.plan || 'gratis';
      const esUltra = plan === 'ultra';
      const esPro = plan === 'pro';

      let insigniaVerificado = '';
      if (esUltra) insigniaVerificado = '<span class="inline-flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm">✓✓ Comercio Verificado Ultra</span>';
      else if (esPro) insigniaVerificado = '<span class="inline-flex items-center gap-1 bg-sky-50 text-sky-700 border border-sky-200 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm">✓ Comercio Verificado Pro</span>';

      const pagos = [];
      if (comercioActivo.pagos_efectivo) pagos.push('Efectivo');
      if (comercioActivo.pagos_transferencia) pagos.push('Transferencia');
      if (comercioActivo.pagos_qr) pagos.push('MercadoPago / QR');
      if (comercioActivo.pagos_cuenta_dni) pagos.push('Cuenta DNI');
      if (comercioActivo.pagos_tarjeta) pagos.push((comercioActivo.cuotas_sin_interes ? 'Tarjeta Débito/Crédito (cuotas sin interés)' : 'Tarjeta Débito/Crédito') + (comercioActivo.posnet_domicilio ? '' : ' · en el local'));

      const listaCats = comercioActivo.subcategorias && comercioActivo.subcategorias.length > 0 
        ? comercioActivo.subcategorias 
        : (comercioActivo.categorias || [comercioActivo.categoria || 'General']);

      const colorFondo = esUltra ? (comercioActivo.color_primario || '#f8fafc') : '#f8fafc';
      document.body.style.backgroundColor = colorFondo;
      const colorAcentoBtn = esUltra ? (comercioActivo.color_acento || '#f97316') : '#f97316';
      const posPortada = 'object-center';   // el encuadre se hace al subir la foto
      const direccionLocalEsc = (comercioActivo.direccion || 'Necochea').replace(/'/g, "\\'");

      const redesHtml = generarBotonesRedesSociales(comercioActivo.redes_sociales, plan);

      let horariosHtml = `
        <div class="flex items-center justify-between">
          <span class="font-bold text-slate-400 flex items-center gap-2"><i data-lucide="clock" class="w-4 h-4 text-brand-500"></i> Horario:</span>
          <span class="font-semibold text-slate-700">${esc(obtenerHorarioHoyTexto(comercioActivo))}</span>
        </div>
      `;

      const header = document.getElementById('detalle-comercio-header');
      header.innerHTML = `
        ${(esUltra && comercioActivo.portada_url) ? `
          <div class="h-60 sm:h-96 w-full relative overflow-hidden bg-slate-100">
            <img src="${esc(comercioActivo.portada_url)}" class="w-full h-full ${posPortada} object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent"></div>
          </div>
        ` : ''}

        <div class="p-5 sm:p-6 space-y-3.5 relative bg-white ${(esUltra && comercioActivo.portada_url) ? '-mt-8 sm:-mt-12 z-10 pt-2 rounded-3xl' : ''}">
          
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-start gap-4 min-w-0 flex-1">
              ${comercioActivo.logo_url 
                ? `<img src="${esc(comercioActivo.logo_url)}" class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-white shadow-md flex-shrink-0">`
                : `<div class="w-20 h-20 sm:w-24 sm:h-24 bg-slate-100 rounded-2xl border-2 border-white flex items-center justify-center font-black text-3xl sm:text-4xl flex-shrink-0 shadow-md text-brand-600">${esc(comercioActivo.nombre.charAt(0).toUpperCase())}</div>`
              }
              
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2 flex-wrap">
                  <h2 class="text-xl sm:text-2xl font-black text-slate-900 leading-tight">${esc(comercioActivo.nombre)}</h2>
                </div>
                
                ${insigniaVerificado ? `<div class="mt-1">${insigniaVerificado}</div>` : ''}
                ${typeof nvChipsComercio === 'function' ? nvChipsComercio(comercioActivo, true) + nvBotonOpiniones(comercioActivo) : ''}

                <div class="flex items-center gap-1.5 mt-2 flex-wrap">
                  ${listaCats.map(cat => `<span class="text-[10px] font-bold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-md border border-slate-200">${esc(cat)}</span>`).join('')}
                </div>
              </div>
            </div>

            <div class="flex items-center gap-1.5 flex-shrink-0">
              <span class="text-[9px] font-black px-2.5 py-0.5 rounded-full border shadow-sm ${abierto ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'}">
                ${abierto ? '🟢 ABIERTO' : '🔴 CERRADO'}
              </span>
              ${esDuenio ? `
                <button onclick="prepararModalEditarComercio('${comercioActivo.id}')" class="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 p-1.5 rounded-xl transition flex items-center shadow-sm" title="Editar Local">
                  <i data-lucide="edit-3" class="w-4 h-4 text-brand-500"></i>
                </button>
              ` : ''}
            </div>
          </div>

          <div class="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
            <span class="text-xs text-slate-600 flex items-center gap-1.5 truncate cursor-pointer hover:text-brand-600 transition" data-dir="${esc(comercioActivo.direccion || 'Necochea')}" onclick="abrirMapaDireccion(this.dataset.dir)">
              <i data-lucide="map-pin" class="w-3.5 h-3.5 text-brand-500 flex-shrink-0"></i> 
              <span class="truncate underline decoration-dotted">${esc(comercioActivo.direccion || 'Necochea / Quequén')}</span>
            </span>

            <div class="flex items-center gap-2 flex-shrink-0">
              <button onclick="darLikeComercio('${comercioActivo.id}')" class="bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-700 px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-sm active:scale-95">
                👍 ${likesCount}
              </button>
              <button onclick="toggleFavoritoComercio('${comercioActivo.id}')" class="bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 p-2 rounded-xl text-xs font-bold transition flex items-center shadow-sm active:scale-95">
                <i data-lucide="heart" class="w-4 h-4 ${esFav ? 'fill-rose-500 text-rose-500' : ''}"></i>
              </button>
            </div>
          </div>

          ${comercioActivo.aviso_texto ? `<div class="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl px-3 py-2 text-xs font-semibold flex items-start gap-2"><span>📢</span><p class="leading-snug">${esc(comercioActivo.aviso_texto)}</p></div>` : ''}
          ${estaPausado(comercioActivo) ? `<div class="bg-slate-100 border border-slate-200 text-slate-600 rounded-xl px-3 py-2 text-xs font-semibold flex items-start gap-2"><span>⏸</span><p class="leading-snug">Hoy el local no está tomando pedidos. Podés mirar el catálogo igual.</p></div>` : ''}

          ${redesHtml ? `<div class="pt-1">${redesHtml}</div>` : ''}

          <div class="pt-2.5 border-t border-slate-100 space-y-2 text-xs text-slate-600">
            ${horariosHtml}

            ${ofreceEnvios ? `
              <div class="flex items-center justify-between">
                <span class="font-bold text-slate-400 flex items-center gap-2"><i data-lucide="truck" class="w-4 h-4 text-brand-500"></i> Costo Envío:</span>
                <span class="${comercioActivo.envio_gratis ? 'text-emerald-600 font-bold' : 'font-semibold text-slate-700'}">${comercioActivo.envio_gratis ? 'GRATIS' : esc(comercioActivo.costo_envio || 'A convenir')}</span>
              </div>
            ` : ''}

            ${(ofreceEnvios && !comercioActivo.envio_gratis && Number(comercioActivo.envio_gratis_desde) > 0) ? `
              <div class="flex items-center justify-between">
                <span class="font-bold text-slate-400 flex items-center gap-2"><i data-lucide="truck" class="w-4 h-4 text-brand-500"></i> Envío gratis desde:</span>
                <span class="text-emerald-600 font-bold">${fmtPrecio(comercioActivo.envio_gratis_desde)}</span>
              </div>
            ` : ''}

            ${Number(comercioActivo.pedido_minimo) > 0 ? `
              <div class="flex items-center justify-between">
                <span class="font-bold text-slate-400 flex items-center gap-2"><i data-lucide="shopping-bag" class="w-4 h-4 text-brand-500"></i> Pedido mínimo:</span>
                <span class="font-semibold text-slate-700">${fmtPrecio(comercioActivo.pedido_minimo)}</span>
              </div>
            ` : ''}

            <div class="pt-1">
              <span class="font-bold text-slate-400 flex items-center gap-2 mb-1.5"><i data-lucide="credit-card" class="w-4 h-4 text-brand-500"></i> Medios de pago:</span>
              <div class="flex flex-wrap gap-1.5">
                ${pagos.length > 0 
                  ? pagos.map(p => `<span class="bg-slate-50 border border-slate-200 text-slate-600 text-[10px] font-semibold px-2.5 py-1 rounded-md">${p}</span>`).join('')
                  : '<span class="text-slate-400">Efectivo</span>'
                }
              </div>
              ${comercioActivo.aclaracion_pago && String(comercioActivo.aclaracion_pago).trim() ? `<p class="mt-2 text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 leading-snug whitespace-pre-line">🏷️ ${esc(comercioActivo.aclaracion_pago)}</p>` : ''}
            </div>
          </div>
        </div>
      `;

      const boxAccionesDuenio = document.getElementById('acciones-duenio-prod');
      const btnPromoVista = document.getElementById('btn-agregar-promo-vista');

      if (esDuenio) {
        boxAccionesDuenio.classList.remove('hidden');
        document.getElementById('btn-agregar-prod-vista').onclick = () => prepararModalProducto(comercioActivo.id, comercioActivo.nombre);
        // El botón se ve en todos los planes; fuera de Ultra lleva candado y al tocarlo avisa
        btnPromoVista.classList.remove('hidden');
        btnPromoVista.innerHTML = esUltra
          ? '<i data-lucide="tag" class="w-4 h-4"></i> Armar Promoción'
          : '🔒 Promociones y combos · Ultra';
      } else {
        boxAccionesDuenio.classList.add('hidden');
      }

      if (esDuenio) {
        header.insertAdjacentHTML('beforeend', `
          <div class="px-5 pb-4 bg-white flex flex-wrap gap-2">
            <button type="button" onclick="alternarPausaHoy()" class="text-xs font-bold px-3 py-2 rounded-xl border transition ${estaPausado(comercioActivo) ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'}">${estaPausado(comercioActivo) ? '▶️ Reabrir el local' : '⏸ Pausar por hoy'}</button>
            <button type="button" onclick="abrirModalAvisoComercio()" class="text-xs font-bold px-3 py-2 rounded-xl border bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100 transition">📢 Aviso</button>
            ${comercioActivo.calendario_activo ? `<button type="button" onclick="nvAbrirCalendario('${comercioActivo.id}')" class="text-xs font-bold px-3 py-2 rounded-xl border bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 transition">📅 Calendario <span id="res-badge" class="hidden ml-1 bg-rose-500 text-white rounded-full px-1.5 text-[10px]"></span></button>` : ''}
            <button type="button" onclick="abrirModalQrComercio()" class="text-xs font-bold px-3 py-2 rounded-xl border bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200 transition">▦ QR</button>
            <button type="button" onclick="nvResultados('${comercioActivo.id}')" class="text-xs font-bold px-3 py-2 rounded-xl border bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100 transition">📊 Resultados</button>
            <button type="button" onclick="nvAjustePrecios()" class="text-xs font-bold px-3 py-2 rounded-xl border bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200 transition">💲 Ajustar precios</button>
          </div>`);
        const topSolicitados = [...(comercioActivo.productos || [])].filter(p => !p.es_combo)
          .sort((a,b) => (Number(b.solicitudes_count)||0) - (Number(a.solicitudes_count)||0)).slice(0,5);
        header.insertAdjacentHTML('beforeend', `<div class="px-5 pb-5 bg-white"><div class="rounded-2xl border border-brand-100 bg-brand-50/60 p-4"><h3 class="text-xs font-black uppercase tracking-wide text-brand-700 mb-2">📈 Productos más solicitados</h3>${topSolicitados.length && topSolicitados.some(p => Number(p.solicitudes_count)>0) ? topSolicitados.map((p,i)=>`<div class="flex justify-between gap-3 py-1.5 text-xs"><span class="font-semibold text-slate-700">${i+1}. ${esc(p.titulo)}</span><strong class="text-brand-700">${Number(p.solicitudes_count)||0} solicitudes</strong></div>`).join('') : '<p class="text-xs text-slate-500">Todavía no hay solicitudes. Cada clic en “Agregar” suma al contador.</p>'}</div></div>`);
      }
      try { if (window.nvJsonLd) nvJsonLd(comercioActivo); } catch (e) { /* ok */ }
      renderizarProductosComercio(comercioActivo.productos, esDuenio, colorAcentoBtn);

      document.getElementById('vista-inicio').classList.add('hidden');
      document.getElementById('vista-comercio').classList.remove('hidden');
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      if (window.nvCalRenderEnComercio) nvCalRenderEnComercio(comercioActivo, header);

      if (window.lucide) lucide.createIcons();
    }

    // "Agotado con un toque": cambia al instante en pantalla (sin recargar ni volver arriba) y guarda en segundo plano
    async function toggleStockExpress(prodId, estadoActual) {
      const prod = comercioActivo?.productos?.find(x => String(x.id) === String(prodId));
      const nuevoEstado = !estadoActual;
      if (prod) { prod.disponible = nuevoEstado; filtrarProductosComercioActual(); }
      const { error } = await _supabase.from('productos').update({ disponible: nuevoEstado }).eq('id', prodId);
      if (error) {
        if (prod) { prod.disponible = estadoActual; filtrarProductosComercioActual(); }
        alert('No se pudo cambiar: ' + error.message);
        return;
      }
      mostrarToast(nuevoEstado ? 'Listo: vuelve a estar a la venta.' : 'Listo: marcado como agotado.');
    }

    function nvToggleSeccion(btn) {
      const cuerpo = btn.nextElementSibling; if (!cuerpo) return;
      const abrir = cuerpo.style.display === 'none';
      cuerpo.style.display = abrir ? '' : 'none';
      btn.setAttribute('aria-expanded', abrir);
      const f = btn.querySelector('.nv-sec-flecha'); if (f) f.classList.toggle('rotate-180', abrir);
      window.nvSecAbiertas = window.nvSecAbiertas || {};
      window.nvSecAbiertas[btn.dataset.k] = abrir;
    }

    let _ordenOcupado = false;
    async function cambiarOrdenProducto(prodId, direccion) {
      if (_ordenOcupado || !comercioActivo || !comercioActivo.productos) return;
      // Orden real de la lista (la que se ve), con los empates resueltos por la posición actual
      const prods = [...comercioActivo.productos];
      const idx = prods.findIndex(p => p.id === prodId);
      if (idx === -1) return;
      const paso = direccion === 'arriba' ? -1 : 1;
      let t = idx;
      do { t += paso; } while (t >= 0 && t < prods.length && seccionDe(prods[t]) !== seccionDe(prods[idx]));
      if (t < 0 || t >= prods.length) return;
      [prods[idx], prods[t]] = [prods[t], prods[idx]];

      // Se renumera todo (0,1,2…): así nunca hay empates y el orden queda firme
      const cambios = [];
      prods.forEach((p, i) => { if (p.orden !== i) { p.orden = i; cambios.push(p); } });
      comercioActivo.productos = prods;

      const y = window.scrollY;
      filtrarProductosComercioActual();
      window.scrollTo(0, y);
      if (window.lucide) lucide.createIcons();

      _ordenOcupado = true;
      try {
        const res = await Promise.all(cambios.map(p => _supabase.from('productos').update({ orden: p.orden }).eq('id', p.id)));
        if (res.some(r => r && r.error)) mostrarToast('No se pudo guardar el orden. Probá de nuevo.');
      } catch (e) { mostrarToast('No se pudo guardar el orden. Probá de nuevo.'); }
      _ordenOcupado = false;
    }

    function calcularAhorroPorcentualCombo(p) {
      if (configPromo(p)) return descuentoPromoConfig(p);
      if (!p.es_combo || !p.items_combo || !comercioActivo) return 0;
      let sumaOriginal = 0;
      try {
        const items = typeof p.items_combo === 'string' ? JSON.parse(p.items_combo) : p.items_combo;
        items.forEach(it => {
          const prodOrig = comercioActivo.productos.find(x => x.id === it.prodId);
          if (prodOrig) sumaOriginal += (prodOrig.precio * it.cantidad);
        });
      } catch(e) { return 0; }

      if (sumaOriginal > p.precio) {
        return Math.round(((sumaOriginal - p.precio) / sumaOriginal) * 100);
      }
      return 0;
    }

    // Una promo solo figura agotada si alguno de los productos que incluye se quedó sin stock
    function promoTieneProductoAgotado(promo) {
      if (promo && configPromo(promo) && comercioActivo) return productosElegiblesPromo(configPromo(promo), true).length === 0;
      if (!promo || !promo.items_combo || !comercioActivo || !comercioActivo.productos) return false;
      let items = [];
      try {
        items = typeof promo.items_combo === 'string' ? JSON.parse(promo.items_combo) : promo.items_combo;
      } catch (e) { return false; }
      if (!Array.isArray(items)) return false;
      return items.some(it => {
        const prod = comercioActivo.productos.find(x => String(x.id) === String(it.prodId));
        if (!prod || prod.stock === null || prod.stock === undefined) return false;
        return parseInt(prod.stock) <= 0;
      });
    }

    // Oferta = precio anterior tachado. Solo se muestra si el local tiene hoy plan Ultra
    // (si se le venció el plan, las ofertas dejan de verse solas).
    function ofertaDe(p, comercio) {
      if (!p || p.es_combo || !comercio || comercio.plan !== 'ultra') return null;
      const antes = Number(p.precio_anterior), ahora = Number(p.precio);
      if (!(antes > ahora) || !(ahora >= 0)) return null;
      return { antes, pct: Math.round(((antes - ahora) / antes) * 100) };
    }

    function promoVencida(p) {
      if (!p || !p.es_combo || !p.promo_vence) return false;
      const hoy = new Date();
      const hoyISO = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`;
      return String(p.promo_vence).slice(0, 10) < hoyISO;
    }
    // Las promos/combos siempre van a la sección "Promos" (y esa sección se muestra primero)
    function seccionDe(p) { return p.es_combo ? 'Promos' : (p.seccion || ''); }
    function escSeccion(t) {
      return String(t == null ? '' : t).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
    }

    // Talles de un vistazo en la tarjeta: los que hay con stock normales, los últimos en ámbar y los agotados tachados
    function chipsTallesProducto(p) {
      const t = Array.isArray(p.talles_disponibles) ? p.talles_disponibles : [];
      if (!t.length || p.es_combo) return '';
      const st = (p.stock_talles && typeof p.stock_talles === 'object') ? p.stock_talles : {};
      const items = t.map(x => {
        const n = Object.prototype.hasOwnProperty.call(st, x) ? parseInt(st[x]) : null;
        return { x, sin: n !== null && n <= 0, poco: n !== null && n > 0 && n <= 2, n };
      });
      const MAX = 9, vis = items.slice(0, MAX), resto = items.length - vis.length;
      return '<div class="flex items-center gap-1 flex-wrap mt-1.5" aria-label="Talles disponibles">' + vis.map(i =>
        `<span title="${i.sin ? 'Sin stock' : (i.poco ? 'Quedan ' + i.n : 'Disponible')}" class="text-[10px] font-black px-1.5 py-0.5 rounded-md border ${i.sin ? 'text-slate-300 line-through border-slate-200 bg-slate-50' : (i.poco ? 'text-amber-700 border-amber-300 bg-amber-50' : 'text-slate-700 border-slate-300 bg-white')}">${esc(i.x)}</span>`).join('') +
        (resto > 0 ? `<span class="text-[10px] font-bold text-slate-400">+${resto}</span>` : '') + '</div>';
    }

    function renderizarProductosComercio(productos, esDuenio = false, colorBoton = '#f97316') {
      const container = document.getElementById('productos-container');
      if (!/^#[0-9a-fA-F]{6}$/.test(colorBoton || '')) colorBoton = '#f97316';
      
      const plan = comercioActivo?.plan || 'gratis';
      if (window.nvAvisoPuntosComercio) nvAvisoPuntosComercio(productos);   // banner de puntos del comercio
      
      let productosFiltrados = esDuenio 
        ? productos 
        : productos.filter(p => !p.es_solo_promo && !promoVencida(p));

      // Promos y combos: solo Ultra (si el plan baja, dejan de verse)
      if (plan !== 'ultra') productosFiltrados = productosFiltrados.filter(p => !p.es_combo);
      if (plan === 'gratis') productosFiltrados = productosFiltrados.slice(0, 5);
      else if (plan === 'pro') productosFiltrados = productosFiltrados.slice(0, 10);

      const _ordenSec = [];
      productosFiltrados.forEach(p => { const s = seccionDe(p); if (!_ordenSec.includes(s)) _ordenSec.push(s); });
      const _iPromos = _ordenSec.indexOf('Promos');
      if (_iPromos > 0) { _ordenSec.splice(_iPromos, 1); _ordenSec.unshift('Promos'); }
      productosFiltrados = [...productosFiltrados].sort((a, b) => _ordenSec.indexOf(seccionDe(a)) - _ordenSec.indexOf(seccionDe(b)));
      const hayVariasSecciones = _ordenSec.some(s => s !== '');
      const dl = document.getElementById('lista-secciones');
      if (dl) dl.innerHTML = [...new Set((productos || []).map(p => p.seccion).filter(Boolean))].map(s => `<option value="${escSeccion(s)}"></option>`).join('');

      if (productosFiltrados.length === 0) {
        container.innerHTML = `
          <div class="p-10 clean-card rounded-3xl text-center text-slate-400 space-y-3">
            <i data-lucide="package-open" class="w-10 h-10 mx-auto text-slate-400"></i>
            <p class="text-xs font-semibold">No se encontraron productos en este local.</p>
          </div>
        `;
        if (window.lucide) lucide.createIcons();
        return;
      }

      let htmlAcc = '';
      // Secciones plegables: con varias secciones y muchos productos, solo la primera (y Promos) arranca abierta. Buscando, todo abierto.
      const _buscando = ((document.getElementById('input-buscar-comercio') || {}).value || '').trim() !== '';
      const _plegable = hayVariasSecciones && _ordenSec.length >= 2;
      // Vista compacta (2 por fila, foto grande): para locales de ropa / calzado, donde la foto y los talles son lo que decide
      const _flagsC = flagsDeSubcategorias(comercioActivo?.subcategorias || comercioActivo?.categorias || [comercioActivo?.categoria]);
      const _auto = Boolean(_flagsC.talles || (comercioActivo?.productos || []).some(x => (x.talles_disponibles || []).length));
      const compacto = comercioActivo?.formato_catalogo === 'columnas' ? true : comercioActivo?.formato_catalogo === 'lista' ? false : _auto;
      container.className = (!hayVariasSecciones && compacto) ? 'grid grid-cols-2 gap-3' : 'grid grid-cols-1 gap-3.5';
      const _clsGrid = compacto ? 'grid grid-cols-2 gap-3' : 'grid grid-cols-1 gap-3.5';
      window.nvSecAbiertas = window.nvSecAbiertas || {};
      let _seccionAbierta = false;

      productosFiltrados.forEach((p, idx) => {
        if (hayVariasSecciones && (idx === 0 || seccionDe(p) !== seccionDe(productosFiltrados[idx - 1]))) {
          if (_seccionAbierta) htmlAcc += '</div>';
          const _sec = seccionDe(p) || 'Otros';
          const _nSec = productosFiltrados.filter(x => (seccionDe(x) || 'Otros') === _sec).length;
          const _clave = comercioActivo.id + '|' + _sec;
          const _abierta = _buscando || !_plegable ? true : (_clave in window.nvSecAbiertas ? window.nvSecAbiertas[_clave] : true);
          const _toca = _plegable && !_buscando;
          htmlAcc += `<button type="button" data-k="${escSeccion(_clave)}" ${_toca ? 'onclick="nvToggleSeccion(this)"' : ''} aria-expanded="${_abierta}" class="w-full text-left mt-2 px-4 py-3 rounded-2xl border border-slate-200 bg-white shadow-sm flex items-center gap-3 transition ${_toca ? 'cursor-pointer active:scale-[.99] hover:border-brand-300' : 'cursor-default'}"><span class="w-1.5 h-6 rounded-full bg-brand-500"></span><span class="flex-1 text-sm font-black text-slate-800">${escSeccion(_sec)} <span class="text-xs font-bold text-slate-400">· ${_nSec} ${_nSec === 1 ? 'producto' : 'productos'}</span></span>${_toca ? `<span class="nv-sec-flecha w-7 h-7 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center text-sm font-black transition-transform ${_abierta ? 'rotate-180' : ''}">▾</span>` : ''}</button><div class="${_clsGrid}" style="${_abierta ? '' : 'display:none'}">`;
          _seccionAbierta = true;
        }
        const stockNum = (!p.es_combo && p.stock !== null && p.stock !== undefined) ? parseInt(p.stock) : null;
        const esAgotadoPorStock = p.es_combo ? promoTieneProductoAgotado(p) : (stockNum !== null && stockNum <= 0);
        const estaDisponible = (p.disponible !== false) && !esAgotadoPorStock;
        
        const esCombo = Boolean(p.es_combo);
        const oferta = ofertaDe(p, comercioActivo);
        const porcOff = esCombo ? calcularAhorroPorcentualCombo(p) : (oferta ? oferta.pct : 0);

        const categoriasLocal = comercioActivo?.subcategorias || comercioActivo?.categorias || [comercioActivo?.categoria];
        const flagsCat = flagsDeSubcategorias(categoriasLocal);

        const requiereOpcionesModal = esCombo || Boolean(p.requiere_sabores) || Boolean(p.requiere_coccion) || (p.talles_disponibles || []).length > 0 || (p.colores_disponibles || []).length > 0 || Boolean(p.opciones_custom && p.opciones_custom.length > 0) || (p.requiere_sabores === undefined && flagsCat.sabores);

        const esTurno = Boolean(p.reservable) && !esCombo;
        const textoBotonAccion = esTurno ? 'Reservar' : (requiereOpcionesModal ? 'Elegir opciones' : 'Agregar');

        let badgeStock = '';
        if (esAgotadoPorStock) {
          badgeStock = '<span class="text-[9px] font-black bg-rose-50 text-rose-600 border border-rose-200 px-2 py-0.5 rounded-full">AGOTADO</span>';
        } else if (stockNum !== null && stockNum <= 5) {
          badgeStock = `<span class="text-[9px] font-black bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full">Últimas ${stockNum} unidades</span>`;
        }

        const cuotasN = (!p.es_combo && p.cuotas_sin_interes && comercioActivo.pagos_tarjeta && comercioActivo.cuotas_sin_interes) ? Number(p.cuotas_sin_interes) : 0;
        if (cuotasN >= 2) {
          const pr = Number(p.precio) || 0;
          badgeStock += `<span class="text-[9px] font-black bg-sky-50 text-sky-700 border border-sky-200 px-2 py-0.5 rounded-full">💳 ${cuotasN} cuotas sin interés${pr ? ' de ' + (typeof fmtPrecio === 'function' ? fmtPrecio(Math.round(pr / cuotasN)) : '$' + Math.round(pr / cuotasN)) : ''}</span>`;
        }

        if (compacto) {
          const _ult = (comercioActivo.plan || 'gratis') === 'ultra';
          const _suma = _ult && Number(p.puntos_suma) > 0, _canje = _ult && Number(p.puntos_canje) > 0;
          const _ctl = 'p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition';
          htmlAcc += `
          <div class="clean-card rounded-2xl overflow-hidden relative flex flex-col ${!estaDisponible ? 'opacity-60' : ''} ${p.es_solo_promo ? 'border-dashed border-amber-300' : ''}">
            <div class="cursor-pointer flex-1 flex flex-col" onclick="abrirVerProducto('${p.id}')">
              <div class="relative aspect-square bg-slate-100">
                ${p.imagen_url && p.imagen_url_2
                  ? `<div class="nv-card-fotos absolute inset-0 flex overflow-x-auto" style="scroll-snap-type:x mandatory;scrollbar-width:none;-ms-overflow-style:none">
                       <img loading="lazy" decoding="async" src="${esc(p.imagen_url)}" class="w-full h-full object-cover flex-none" style="scroll-snap-align:center">
                       <img loading="lazy" decoding="async" src="${esc(p.imagen_url_2)}" class="w-full h-full object-cover flex-none" style="scroll-snap-align:center">
                     </div>
                     <button type="button" onclick="event.stopPropagation();nvFotoCard(this,-1)" aria-label="Foto anterior" class="nv-card-prev hidden absolute left-1 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/90 text-slate-700 text-sm font-black shadow">‹</button>
                     <button type="button" onclick="event.stopPropagation();nvFotoCard(this,1)" aria-label="Foto siguiente" class="nv-card-next absolute right-1 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/90 text-slate-700 text-sm font-black shadow">›</button>
                     <div class="nv-card-pts absolute bottom-1.5 left-0 right-0 flex justify-center gap-1 pointer-events-none"><span class="w-1.5 h-1.5 rounded-full bg-brand-500 border border-white"></span><span class="w-1.5 h-1.5 rounded-full bg-white/80 border border-slate-300"></span></div>`
                  : p.imagen_url
                  ? `<img loading="lazy" decoding="async" src="${esc(p.imagen_url)}" class="absolute inset-0 w-full h-full object-cover">`
                  : `<div class="w-full h-full flex items-center justify-center text-slate-300"><i data-lucide="${esCombo ? 'tag' : 'image'}" class="w-9 h-9"></i></div>`}
                ${_suma ? `<span class="absolute top-1.5 left-1.5 text-[9px] font-black bg-amber-100/95 text-amber-800 px-1.5 py-0.5 rounded-md shadow-sm">✨ +${esc(String(p.puntos_suma))}</span>` : ''}
                ${_canje ? `<span class="absolute top-1.5 right-1.5 text-[9px] font-black bg-violet-100/95 text-violet-800 px-1.5 py-0.5 rounded-md shadow-sm">🎁 ${Number(p.puntos_canje)} pts</span>` : ''}
                ${porcOff > 0 ? `<span class="absolute bottom-1.5 left-1.5 text-[10px] font-black bg-emerald-500 text-white px-1.5 py-0.5 rounded-md shadow-sm">${etiquetaDescuento(p, porcOff)}</span>` : ''}
                ${!estaDisponible ? '<span class="absolute inset-0 flex items-center justify-center bg-white/55 text-xs font-black text-rose-600 tracking-wide">AGOTADO</span>' : ''}
              </div>
              <div class="p-2.5 flex flex-col gap-1 flex-1">
                <h4 class="font-bold text-[13px] leading-snug text-slate-900 break-words" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(p.titulo)}</h4>
                <div class="flex items-baseline gap-1.5 flex-wrap">
                  <p class="text-base font-black text-brand-600 whitespace-nowrap">${precioTextoPromo(p)}</p>
                  ${oferta ? `<span class="text-[11px] font-bold text-slate-400 line-through">${fmtPrecio(oferta.antes)}</span>` : ''}
                </div>
                ${chipsTallesProducto(p)}
                ${p.descripcion ? `<p class="text-[11px] text-slate-500 leading-snug" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-overflow:ellipsis">${esc(p.descripcion)}</p>` : ''}
                ${cuotasN >= 2 ? `<span class="text-[10px] font-black text-sky-700">💳 ${cuotasN} cuotas sin interés</span>` : ''}
                ${esTurno && window.nvResResumenTurno ? `<p class="text-[10px] font-bold text-emerald-700">📅 ${esc(nvResResumenTurno(p))}</p>` : ''}
              </div>
            </div>
            ${esDuenio ? `
            <div class="flex items-center justify-between gap-0.5 flex-wrap px-1.5 py-1.5 border-t border-slate-100 bg-slate-50/70">
              <button onclick="cambiarOrdenProducto('${p.id}', 'arriba')" title="Subir" class="${_ctl}"><i data-lucide="arrow-up" class="w-4 h-4"></i></button>
              <button onclick="cambiarOrdenProducto('${p.id}', 'abajo')" title="Bajar" class="${_ctl}"><i data-lucide="arrow-down" class="w-4 h-4"></i></button>
              <button onclick="${esCombo ? `prepararEditarPromo('${p.id}')` : `prepararEditarProducto('${p.id}')`}" title="Editar" class="${_ctl}"><i data-lucide="edit-3" class="w-4 h-4"></i></button>
              ${esCombo ? '' : `<button onclick="nvDuplicarProducto('${p.id}')" title="Duplicar" class="${_ctl}"><i data-lucide="copy" class="w-4 h-4"></i></button>`}
              <button onclick="eliminarProducto('${p.id}')" title="Eliminar" class="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
              <button onclick="toggleStockExpress('${p.id}', ${p.disponible !== false})" class="w-full mt-1 text-[10px] font-black px-2 py-1.5 rounded-lg border transition ${p.disponible !== false ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-600 border-rose-200'}">${p.disponible !== false ? 'Marcar agotado' : 'Volver a vender'}</button>
            </div>` : ''}
          </div>`;
          return;
        }

        htmlAcc += `
          <div class="clean-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative group transition duration-300 overflow-hidden ${!estaDisponible ? 'opacity-60 bg-slate-50' : ''} ${p.es_solo_promo ? 'border-dashed border-amber-300 bg-amber-50/40' : ''}">
            
            <div class="flex items-center gap-4 overflow-hidden cursor-pointer flex-1 z-10" onclick="abrirVerProducto('${p.id}')">
              ${p.imagen_url 
                ? `<img loading="lazy" decoding="async" src="${esc(p.imagen_url)}" class="w-20 h-20 rounded-xl object-cover border border-slate-200 flex-shrink-0 group-hover:scale-105 transition duration-300 shadow-sm">` 
                : `<div class="w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 flex-shrink-0 border border-slate-200"><i data-lucide="${esCombo ? 'tag' : 'package'}" class="w-7 h-7"></i></div>`}
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2 flex-wrap">
                  <h4 class="font-bold text-base text-slate-900 break-words group-hover:text-brand-600 transition">${esc(p.titulo)}</h4>
                  ${esCombo ? '<span class="text-[9px] font-black bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full">PROMO</span>' : ''}
                  ${window.nvBadgesPuntos ? nvBadgesPuntos(p, comercioActivo) : ''}
                  ${p.es_solo_promo ? '<span class="text-[9px] font-black bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded-full">SOLO COMBO</span>' : ''}
                  ${promoVencida(p) ? '<span class="text-[9px] font-black bg-rose-50 text-rose-600 border border-rose-200 px-2 py-0.5 rounded-full">VENCIDA</span>' : ''}
                  ${badgeStock}
                  ${(!estaDisponible && !esAgotadoPorStock) ? '<span class="text-[9px] font-black bg-rose-50 text-rose-600 border border-rose-200 px-2 py-0.5 rounded-full">AGOTADO</span>' : ''}
                </div>
                <p class="text-xs text-slate-500 truncate mt-0.5">${esc(p.descripcion || 'Tocar para ver detalles')}</p>
                ${esTurno && window.nvResResumenTurno ? `<p class="text-[11px] font-bold text-emerald-700 mt-0.5">📅 ${esc(nvResResumenTurno(p))}</p>` : ''}
                ${chipsTallesProducto(p)}
                
                <div class="flex items-center gap-x-2 gap-y-1 mt-1.5 flex-wrap">
                  <p class="${configPromo(p) ? 'text-base' : 'text-lg'} font-black text-brand-600 whitespace-nowrap">${precioTextoPromo(p)}</p>
                  ${oferta ? `<span class="text-xs font-bold text-slate-400 line-through">${fmtPrecio(oferta.antes)}</span>` : ''}
                  ${porcOff > 0 ? `<span class="text-[10px] font-black bg-emerald-50 text-emerald-600 border border-emerald-200 px-2.5 py-1 rounded-md whitespace-nowrap">${etiquetaDescuento(p, porcOff)}</span>` : ''}
                </div>
              </div>
            </div>

            <div class="flex items-center justify-between sm:justify-end gap-2 flex-shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 z-10">
              ${esDuenio ? `
                <div class="flex items-center gap-1 border-r border-slate-200 pr-2">
                  <button onclick="cambiarOrdenProducto('${p.id}', 'arriba')" title="Subir" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition ${idx === 0 ? 'opacity-30 cursor-not-allowed' : ''}">
                    <i data-lucide="arrow-up" class="w-4 h-4"></i>
                  </button>
                  <button onclick="cambiarOrdenProducto('${p.id}', 'abajo')" title="Bajar" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition ${idx === productosFiltrados.length - 1 ? 'opacity-30 cursor-not-allowed' : ''}">
                    <i data-lucide="arrow-down" class="w-4 h-4"></i>
                  </button>
                  <button onclick="toggleStockExpress('${p.id}', ${p.disponible !== false})" title="Cambiar disponibilidad" class="text-[10px] font-black px-2.5 py-1.5 rounded-lg border transition whitespace-nowrap ${p.disponible !== false ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-rose-50 hover:text-rose-600' : 'bg-rose-50 text-rose-600 border-rose-200 hover:bg-emerald-50 hover:text-emerald-700'}">
                    ${p.disponible !== false ? 'Marcar agotado' : 'Volver a vender'}
                  </button>
                  <button onclick="${esCombo ? `prepararEditarPromo('${p.id}')` : `prepararEditarProducto('${p.id}')`}" title="Editar" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition">
                    <i data-lucide="edit-3" class="w-4 h-4"></i>
                  </button>
                  ${esCombo ? '' : `<button onclick="nvDuplicarProducto('${p.id}')" title="Duplicar" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"><i data-lucide="copy" class="w-4 h-4"></i></button>`}
                  <button onclick="eliminarProducto('${p.id}')" title="Eliminar" class="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition">
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                  </button>
                </div>
              ` : ''}

              ${estaDisponible ? `
                <button onclick="intentarAgregarProducto('${p.id}')" style="background-color: ${colorBoton};" class="text-white font-black px-4 py-2.5 rounded-xl text-xs whitespace-nowrap shadow-md transition flex items-center gap-1.5 active:scale-95 hover:opacity-90">
                  <i data-lucide="${esTurno ? 'calendar-check' : 'plus'}" class="w-4 h-4"></i> ${textoBotonAccion}
                </button>
              ` : `
                <span class="text-xs font-bold text-slate-400 bg-slate-100 px-3 py-2 rounded-xl">Agotado</span>
              `}
            </div>
          </div>
        `;
      });

      if (_seccionAbierta) htmlAcc += '</div>';
      container.innerHTML = htmlAcc;
      if (window.lucide) lucide.createIcons();
    }

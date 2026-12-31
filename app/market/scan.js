/* ماسح باركود حقيقي — كاميرا الموبايل + BarcodeDetector.
   لو المتصفح مش داعم (Safari/فايرفوكس) بيطلب الرقم بالإيد. مفيش مكتبات خارجية. */
(function () {
  function closeSheet() {
    var w = document.getElementById('nd-scan');
    if (!w) return;
    try { if (w._stream) w._stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) { }
    w.remove();
  }

  function sheet(html) {
    closeSheet();
    var w = document.createElement('div');
    w.id = 'nd-scan';
    w.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.72);z-index:120;display:flex;align-items:center;justify-content:center;padding:16px';
    w.innerHTML = '<div style="background:#fff;border-radius:16px;width:100%;max-width:420px;padding:16px;font-family:system-ui,sans-serif">' + html + '</div>';
    document.body.appendChild(w);
    return w;
  }

  window.ndScanBarcode = function (onDone) {
    var supported = ('BarcodeDetector' in window) && navigator.mediaDevices && navigator.mediaDevices.getUserMedia;
    var w = sheet(
      '<div style="font:800 16px/1.4 system-ui;color:#0f172a;margin-bottom:10px">مسح باركود</div>' +
      (supported
        ? '<video id="nd-scan-v" playsinline muted style="width:100%;border-radius:12px;background:#0f172a;aspect-ratio:4/3;object-fit:cover"></video>' +
          '<div id="nd-scan-msg" style="font:600 12.5px/1.7 system-ui;color:#64748b;margin-top:8px">وجّه الكاميرا ناحية الباركود…</div>'
        : '<div style="font:600 12.5px/1.8 system-ui;color:#64748b;margin-bottom:10px">الكاميرا مش متاحة على المتصفح ده — اكتب رقم الباركود.</div>') +
      '<input id="nd-scan-in" inputmode="numeric" placeholder="رقم الباركود" style="width:100%;margin-top:10px;padding:12px;border:1px solid #cbd5e1;border-radius:10px;font:600 14px system-ui">' +
      '<div style="display:flex;gap:8px;margin-top:10px">' +
      '<button id="nd-scan-ok" style="flex:1;border:0;border-radius:10px;padding:12px;background:#0f6b52;color:#fff;font:800 14px system-ui">استخدم الرقم</button>' +
      '<button id="nd-scan-x" style="border:1px solid #cbd5e1;border-radius:10px;padding:12px;background:#fff;font:800 14px system-ui">إلغاء</button>' +
      '</div>');

    var done = function (code) {
      code = String(code || '').trim();
      closeSheet();
      if (code && typeof onDone === 'function') onDone(code);
    };

    w.querySelector('#nd-scan-x').onclick = closeSheet;
    w.querySelector('#nd-scan-ok').onclick = function () { done(w.querySelector('#nd-scan-in').value); };

    if (!supported) { try { w.querySelector('#nd-scan-in').focus(); } catch (e) { } return; }

    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false })
      .then(function (stream) {
        var v = w.querySelector('#nd-scan-v');
        v.srcObject = stream; v.play();
        var det = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'code_128', 'upc_a', 'upc_e', 'qr_code'] });
        var stop = false;
        var tick = function () {
          if (stop || !document.getElementById('nd-scan')) return;
          det.detect(v).then(function (codes) {
            if (codes && codes.length && codes[0].rawValue) { stop = true; done(codes[0].rawValue); }
            else setTimeout(tick, 260);
          }).catch(function () { setTimeout(tick, 400); });
        };
        setTimeout(tick, 300);
      })
      .catch(function () {
        var m = w.querySelector('#nd-scan-msg');
        if (m) m.textContent = 'مش قادر أفتح الكاميرا — اكتب رقم الباركود.';
      });
  };
})();

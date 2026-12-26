/* ===== نقل التسميع بين جهاز الطالب وجهاز الأستاذة =====
   نسخة العرض بتستخدم خدمة نقل عامة (ntfy.sh) بموضوع خاص بكل مركز:
   الملفات بتتمسح لوحدها بعد ٣ ساعات، والنسخة النهائية بتتحول لسيرفر المركز
   بمجرد ما يتحط رابط الـAPI في TILAWA_API.
   الاستخدام: RELAY.pushRec(rec, dataUrl) / RELAY.pollRecs() / RELAY.pushFeedback(...) / RELAY.pollFeedback(code)
*/
window.RELAY = (function () {
  var KEY = "q7m2x9";                      /* مفتاح الموضوع — بيتغيّر لكل مركز عند التسليم */
  var HOST = "https://ntfy.sh";
  function T() { return window.TIL; }
  function topic(kind) { return "nd-tilaawa-" + T().SLUG + "-" + KEY + "-" + kind; }

  function dataUrlToBlob(d) {
    var p = String(d).split(","), mime = (p[0].match(/:(.*?);/) || [])[1] || "audio/webm";
    var bin = atob(p[1]), arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }
  function post(kind, obj) {
    return fetch(HOST + "/" + topic(kind), { method: "POST", body: JSON.stringify(obj), headers: { "Title": kind } })
      .then(function (r) { return r.json(); });
  }
  function poll(kind) {
    return fetch(HOST + "/" + topic(kind) + "/json?poll=1&since=12h")
      .then(function (r) { return r.text(); })
      .then(function (t) {
        return t.trim().split("\n").filter(Boolean).map(function (l) { try { return JSON.parse(l); } catch (e) { return null; } })
          .filter(function (m) { return m && m.event === "message"; });
      });
  }
  /* ملف التسجيل + بياناته في اسم الملف */
  function pushRec(rec, dataUrl) {
    var name = ["ndrec", rec.id, rec.studentId, rec.surah, rec.from, rec.to, rec.dur || 0].join("__") + ".webm";
    var body = dataUrl ? dataUrlToBlob(dataUrl) : new Blob([new Uint8Array([0])], { type: "audio/webm" });
    return fetch(HOST + "/" + topic("recs"), {
      method: "PUT", body: body,
      headers: { "Filename": name, "X-Title": "تسميع", "X-Tags": "book" }
    }).then(function (r) { return r.json(); }).catch(function () { return null; });
  }
  function parseRec(m) {
    var a = m.attachment; if (!a || !a.url) return null;
    var p = String(a.name || "").replace(/\.webm$/, "").split("__");
    if (p[0] !== "ndrec") return null;
    return { id: p[1], studentId: p[2], surah: +p[3], from: +p[4], to: +p[5], dur: +p[6], remoteUrl: a.url, ts: new Date(m.time * 1000).toISOString() };
  }
  function pollRecs() { return poll("recs").then(function (ms) { return ms.map(parseRec).filter(Boolean); }); }

  function pushFeedback(rec, marks, grade, note) {
    return post("fb", { kind: "fb", code: (T().byId(rec.studentId) || {}).code, rec: rec.id, surah: rec.surah, from: rec.from, to: rec.to, grade: grade, note: note, marks: marks, at: new Date().toISOString() });
  }
  function pollFeedback(code) {
    return poll("fb").then(function (ms) {
      return ms.map(function (m) { try { return JSON.parse(m.message); } catch (e) { return null; } })
        .filter(function (o) { return o && o.kind === "fb" && o.code === code; });
    });
  }
  return { pushRec: pushRec, pollRecs: pollRecs, pushFeedback: pushFeedback, pollFeedback: pollFeedback, topic: topic };
})();

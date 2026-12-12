(function (global) {
  "use strict";

  function formatValue(val) {
    if (typeof val === "string") return val;
    if (val === undefined) return "undefined";
    if (val === null) return "null";
    if (typeof val === "object") {
      try {
        return JSON.stringify(val);
      } catch (_) {
        return String(val);
      }
    }
    return String(val);
  }

  function translateError(err) {
    const raw = err && err.message ? err.message : String(err);
    if (/is not defined/i.test(raw)) {
      const name = raw.split(" ")[0];
      return (
        raw +
        " — Tips pemula: '" +
        name +
        "' belum dideklarasikan. Cek salah ketik atau pastikan teks diapit tanda kutip."
      );
    }
    if (/Unexpected identifier|Unexpected token|Invalid or unexpected token/i.test(raw)) {
      return (
        raw +
        " — Tips pemula: Periksa tanda baca seperti tanda kutip (\" \"), titik koma (;), atau kurung ( ) { } yang belum ditutup."
      );
    }
    if (/Unexpected end of input/i.test(raw)) {
      return (
        raw +
        " — Tips pemula: Sepertinya ada kurung kurawal { } atau tanda kurung ( ) yang lupa ditutup."
      );
    }
    return raw;
  }

  function runJavaScript(code) {
    const logs = [];
    const errors = [];

    const mockConsole = {
      log: function () {
        const line = Array.from(arguments).map(formatValue).join(" ");
        logs.push(line);
      },
      info: function () {
        const line = Array.from(arguments).map(formatValue).join(" ");
        logs.push(line);
      },
      warn: function () {
        const line = "Peringatan: " + Array.from(arguments).map(formatValue).join(" ");
        logs.push(line);
      },
      error: function () {
        const line = Array.from(arguments).map(formatValue).join(" ");
        errors.push(line);
      }
    };

    try {
      const fn = new Function("console", '"use strict";\n' + code);
      fn(mockConsole);
    } catch (err) {
      errors.push(translateError(err));
    }

    return { logs, errors };
  }

  function buildSrcdoc({ html, css, js, channelId }) {
    const safeJs = (js || "").replace(/<\/script>/gi, "<\\/script>");
    const safeCss = (css || "").replace(/<\/style>/gi, "<\\/style>");

    return [
      "<!DOCTYPE html>",
      '<html lang="id">',
      "<head>",
      '<meta charset="UTF-8" />',
      "<style>",
      safeCss,
      "</style>",
      "</head>",
      "<body>",
      html || "",
      "<script>",
      "(function () {",
      '  var channel = "' + String(channelId || "default") + '";',
      "  function send(type, args) {",
      "    var text = Array.prototype.slice.call(args).map(function (v) {",
      '      if (typeof v === "string") return v;',
      "      try { return JSON.stringify(v); } catch (e) { return String(v); }",
      '    }).join(" ");',
      '    window.parent.postMessage({ source: "kodenol-preview", channelId: channel, type: type, text: text }, "*");',
      "  }",
      "  console.log = function () { send('log', arguments); };",
      "  console.info = function () { send('log', arguments); };",
      "  console.warn = function () { send('log', arguments); };",
      "  console.error = function () { send('error', arguments); };",
      "  window.onerror = function (msg) {",
      "    send('error', [msg]);",
      "    return true;",
      "  };",
      "})();",
      "<\/script>",
      "<script>",
      "try {",
      safeJs,
      "} catch (err) {",
      "  console.error(err && err.message ? err.message : String(err));",
      "}",
      "<\/script>",
      "</body>",
      "</html>"
    ].join("\n");
  }

  function renderWebPreview(iframeEl, options) {
    if (!iframeEl) return;
    iframeEl.srcdoc = buildSrcdoc(options);
  }

  global.KodeNolSandbox = {
    runJavaScript,
    renderWebPreview,
    translateError
  };
})(window);

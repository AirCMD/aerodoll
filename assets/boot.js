/* AERODOLL bootstrap. Visual obfuscation, not encryption. */
(() => {
  const root = new URL('../', document.currentScript.src);
  window.__AERO_ROOT__ = root.href;
  const words = {hah:0,haha:1,hahah:2,hahahah:3};
  fetch(new URL('assets/haha.txt?v=0.4.2', root),{cache:'no-cache'}).then(response => {
    if (!response.ok) throw Error('Network');
    return response.text();
  }).then(text => {
    const tokens = text.trim().split(/\s+/); 
    if (tokens.length % 4) throw Error('Payload');
    const bytes = new Uint8Array(tokens.length / 4);
    for (let i = 0; i < bytes.length; i++) {
      let byte = 0;
      for (let j=0; j<4; j++) {
        const digit=words[tokens[i*4+j]];
        if (digit === undefined) throw Error('Payload');
        byte=(byte<<2)|digit;
      }
      bytes[i]=byte;
    }
    const blob = URL.createObjectURL(new Blob([bytes], {type:'text/javascript'}));
    const script = document.createElement('script');
    script.src=blob; script.onload=()=>URL.revokeObjectURL(blob);
    script.onerror=()=>{URL.revokeObjectURL(blob);showError();};
    document.head.append(script);
  }).catch(showError);
  function showError(){
    document.getElementById('app').textContent='AERODOLL // Не вдалося завантажити мережу. Відкрийте сайт через GitHub Pages або локальний HTTP-сервер.';
  }
})();

  function showError(){
    document.getElementById('app').textContent='AERODOLL // Не вдалося завантажити мережу. Відкрийте сайт через GitHub Pages або локальний HTTP-сервер.';
  }
})();

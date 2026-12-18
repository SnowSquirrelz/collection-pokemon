/* Sauvegarde de l'appli hors de Claude.
   - Avec Firebase (config.js rempli) : connexion par e-mail, données synchronisées entre appareils, utilisables hors ligne.
   - Sans configuration : mode local, tout reste dans ce navigateur.
   Expose window.claude.use('db' | 'assets' | 'downloads'), la même interface que l'appli utilisait dans Claude,
   et window.PhotoStore pour afficher les photos. */
(function () {
  'use strict';
  const CFG = window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey ? window.FIREBASE_CONFIG : null;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const nid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  let resolveDb, root = null, mode = CFG ? 'cloud' : 'local', user = null;
  const dbReady = new Promise(r => { resolveDb = r });

  /* ---------- Mode local : localStorage, même interface que Firestore ---------- */
  function localDb() {
    const K = 'pkc_local_', subs = {};
    const read = col => { try { return JSON.parse(localStorage.getItem(K + col) || '{}') } catch (e) { return {} } };
    const write = (col, m) => { try { localStorage.setItem(K + col, JSON.stringify(m)) } catch (e) { const er = new Error('quota'); er.code = 'quota_exceeded'; throw er } };
    const snap = col => { const m = read(col); return { docs: Object.keys(m).map(id => ({ id, data: () => m[id] })), metadata: { fromCache: false } } };
    const emit = col => (subs[col] || []).forEach(f => { try { f(snap(col)) } catch (e) { console.error(e) } });
    const api = {
      doc(path) {
        const [col, id] = path.split('/');
        return {
          async set(o) { const m = read(col); m[id] = JSON.parse(JSON.stringify(o)); write(col, m); emit(col) },
          async delete() { const m = read(col); delete m[id]; write(col, m); emit(col) },
          async get() { const m = read(col); return { exists: id in m, data: () => m[id] } }
        };
      },
      collection(col) {
        return {
          onSnapshot(cb) { (subs[col] = subs[col] || []).push(cb); setTimeout(() => cb(snap(col)), 0); return () => { subs[col] = subs[col].filter(f => f !== cb) } },
          async get() { return snap(col) }
        };
      }
    };
    addEventListener('storage', e => { if (e.key && e.key.startsWith(K)) emit(e.key.slice(K.length)) });
    return api;
  }

  /* ---------- Firebase ---------- */
  function cloudDb(fs, uid) {
    const base = fs.collection('users').doc(uid);
    const clean = o => JSON.parse(JSON.stringify(o)); /* Firestore refuse undefined */
    return {
      doc(path) { const [col, id] = path.split('/'); const r = base.collection(col).doc(id); return { set: o => r.set(clean(o)), delete: () => r.delete(), get: () => r.get() } },
      collection(col) {
        const c = base.collection(col);
        return {
          onSnapshot(cb, err) { let lastCache = null; return c.onSnapshot({ includeMetadataChanges: true }, s => {
            /* on ignore les notifications sans changement de données (simple confirmation d'enregistrement) */
            if (lastCache !== null && s.docChanges().length === 0 && s.metadata.fromCache === lastCache) return; lastCache = s.metadata.fromCache;
            cb({ docs: s.docs.map(d => ({ id: d.id, data: () => d.data() })), metadata: { fromCache: s.metadata.fromCache } }) }, e => { e.code = e.code || 'erreur'; err && err(e) }) },
          get: () => c.get()
        };
      }
    };
  }

  /* ---------- Écran de connexion et d'inscription ---------- */
  function loginScreen(auth) {
    const bg = document.createElement('div'); bg.className = 'login'; let signup = false;
    const draw = () => {
      bg.innerHTML = `<form class="login-box" autocomplete="on"><b>Ma collection</b><p>${signup ? 'Crée ton compte gratuit : ta collection sera synchronisée sur tous tes appareils.' : 'Connecte-toi pour retrouver ta collection sur tous tes appareils.'}</p>
        <label>Adresse e-mail<input id="lg-mail" type="email" autocomplete="username" required></label>
        <label>Mot de passe${signup ? ' (8 caractères minimum)' : ''}<input id="lg-pass" type="password" autocomplete="${signup ? 'new-password' : 'current-password'}" minlength="${signup ? 8 : 1}" required></label>
        ${signup ? '<label>Confirme le mot de passe<input id="lg-pass2" type="password" autocomplete="new-password" minlength="8" required></label>' : ''}
        <button class="btn" type="submit">${signup ? 'Créer mon compte' : 'Se connecter'}</button><p class="lg-err" role="alert"></p>
        <button class="lg-link" type="button" data-sw>${signup ? 'J\'ai déjà un compte : me connecter' : 'Pas encore de compte ? En créer un'}</button>
        ${signup ? '<p class="lg-small">Ton e-mail sert uniquement à te connecter. Ta collection est privée : personne d\'autre ne peut la voir.</p>' : '<button class="lg-link" type="button" data-reset>Mot de passe oublié</button>'}</form>`;
      const f = bg.querySelector('form'), er = bg.querySelector('.lg-err');
      bg.querySelector('[data-sw]').onclick = () => { signup = !signup; draw() };
      f.addEventListener('submit', async e => {
        e.preventDefault(); const m = $('#lg-mail').value.trim(), pw = $('#lg-pass').value;
        if (signup) {
          if (pw.length < 8) { er.textContent = 'Le mot de passe doit faire au moins 8 caractères.'; return }
          if (pw !== $('#lg-pass2').value) { er.textContent = 'Les deux mots de passe ne correspondent pas.'; return }
          er.textContent = 'Création du compte…';
          try { await auth.createUserWithEmailAndPassword(m, pw) }
          catch (x) { const c = x.code || ''; er.textContent = /email-already-in-use/.test(c) ? 'Un compte existe déjà avec cet e-mail : connecte-toi.' : /invalid-email/.test(c) ? 'Adresse e-mail invalide.' : /weak-password/.test(c) ? 'Mot de passe trop faible.' : /operation-not-allowed|admin-restricted/.test(c) ? 'Les inscriptions sont fermées pour le moment.' : 'Création impossible (' + (c || 'erreur') + ').' }
          return;
        }
        er.textContent = 'Connexion…';
        try { await auth.signInWithEmailAndPassword(m, pw) }
        catch (x) { er.textContent = /wrong-password|invalid-credential|user-not-found|invalid-login/.test(x.code || '') ? 'E-mail ou mot de passe incorrect.' : 'Connexion impossible (' + (x.code || 'erreur') + ').' }
      });
      const rs = bg.querySelector('[data-reset]');
      if (rs) rs.onclick = async () => { const m = $('#lg-mail').value.trim(); if (!m) { er.textContent = 'Tape d\'abord ton e-mail.'; return } try { await auth.sendPasswordResetEmail(m); er.textContent = 'E-mail de réinitialisation envoyé.' } catch (x) { er.textContent = 'Envoi impossible (' + (x.code || 'erreur') + ').' } };
    };
    draw(); document.body.appendChild(bg);
    return () => bg.remove();
  }

  async function start() {
    if (!CFG || !window.firebase) { mode = 'local'; root = localDb(); resolveDb(root); return }
    try {
      firebase.initializeApp(CFG);
      const fs = firebase.firestore(); FS = fs;
      try { await fs.enablePersistence({ synchronizeTabs: true }) } catch (e) { /* un autre onglet ou navigateur privé : pas de cache hors ligne */ }
      const auth = firebase.auth(); let closeLogin = null;
      auth.onAuthStateChanged(u => {
        if (u) { if (closeLogin) { closeLogin(); closeLogin = null } if (!root) { user = u; root = cloudDb(fs, u.uid); resolveDb(root) } else if (user && user.uid !== u.uid) location.reload() }
        else { if (root) location.reload(); else if (!closeLogin) closeLogin = loginScreen(auth) }
      });
      window.signOutApp = () => auth.signOut();
    } catch (e) { console.error(e); mode = 'local'; root = localDb(); resolveDb(root) }
  }

  /* ---------- Photos : stockées en JPEG dans la base, mises en cache en mémoire ---------- */
  const PH = {}, pending = {};
  const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  function blobToData(b) { return new Promise((r, j) => { const f = new FileReader(); f.onload = () => r(f.result); f.onerror = j; f.readAsDataURL(b) }) }
  async function loadPhoto(id) {
    if (PH[id]) return PH[id]; if (pending[id]) return pending[id];
    return pending[id] = (async () => { const db = await dbReady; try { const s = await db.doc('photos/' + id).get(); const d = s.exists ? s.data() : null; if (d && d.d) PH[id] = d.d } catch (e) { } delete pending[id]; return PH[id] || null })();
  }
  function hydrate(rootEl) {
    (rootEl || document).querySelectorAll('img[data-ph]').forEach(img => {
      const id = img.dataset.ph; if (!id || img.dataset.done) return; img.dataset.done = 1;
      if (PH[id]) { img.src = PH[id]; return }
      loadPhoto(id).then(u => { if (u) img.src = u; else img.dispatchEvent(new Event('error')) });
    });
  }
  new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches && n.matches('img[data-ph]')) hydrate(n.parentNode); else if (n.querySelector && n.querySelector('img[data-ph]')) hydrate(n) } }).observe(document.documentElement, { childList: true, subtree: true });
  window.PhotoStore = {
    url: id => PH[id] || '', blank: BLANK, load: loadPhoto,
    async put(blob) { const db = await dbReady, d = await blobToData(blob), id = 'ph' + nid(); if (d.length > 950000) throw Object.assign(new Error('trop grande'), { code: 'too_large' }); await db.doc('photos/' + id).set({ d, t: Date.now() }); PH[id] = d; return id },
    async putData(id, d) { const db = await dbReady; await db.doc('photos/' + id).set({ d, t: Date.now() }); PH[id] = d }
  };

  /* ---------- Téléchargements : un vrai fichier, hors de Claude ---------- */
  const downloads = {
    async save({ filename, data, type }) {
      const b = data instanceof Blob ? data : new Blob([data], { type: type || (/\.pdf$/i.test(filename) ? 'application/pdf' : /\.json$/i.test(filename) ? 'application/json' : 'text/csv;charset=utf-8') });
      const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
    }
  };

  window.claude = {
    use: async name => {
      if (name === 'db') return dbReady;
      if (name === 'assets') { await dbReady; return { upload: async blob => ({ id: await window.PhotoStore.put(blob) }) } }
      if (name === 'downloads') return downloads;
      return null;
    }
  };
  /* Données partagées entre tous les comptes (liste anonyme des cartes à coter) */
  let FS = null;
  window.Store = { mode: () => mode, user: () => user, ready: dbReady,
    pub: async (path, obj) => { if (mode !== 'cloud' || !FS) return; const [c, id] = path.split('/'); await FS.collection(c).doc(id).set(obj) } };
  start();
})();

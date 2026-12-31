// Small stand-in for the design canvas's runtime, so these mockups also open
// straight from the repo. Mockup tooling only; not for the app.
(() => {
  const SVG = 'http://www.w3.org/2000/svg';
  const HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  const get = (path, scope) => {
    if (path === 'true') return true;
    if (path === 'false') return false;
    return path.split('.').reduce((v, k) => (v == null ? v : v[k]), scope);
  };
  const fill = (text, scope) => {
    const whole = text.match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/);
    if (whole) return get(whole[1], scope);
    return text.replace(HOLE, (_, p) => { const v = get(p, scope); return v == null ? '' : v; });
  };
  const build = (nodes, scope, out) => {
    for (const n of nodes) {
      if (n.nodeType === 3) {
        if (n.data.trim()) out.push({ text: n.data.replace(HOLE, (_, p) => { const v = get(p, scope); return v == null || v === false ? '' : v; }) });
        else if (n.data && !n.data.includes('\n')) out.push({ text: ' ' });
      } else if (n.nodeType === 1) {
        const tag = n.localName;
        if (tag === 'helmet') continue;
        if (tag === 'sc-if') { if (fill(n.getAttribute('value'), scope)) build(n.childNodes, scope, out); out.push({ text: '' }); continue; }
        if (tag === 'sc-for') {
          (fill(n.getAttribute('list'), scope) || []).forEach((x, i) => build(n.childNodes, { ...scope, [n.getAttribute('as')]: x, $index: i }, out));
          out.push({ text: '' });
          continue;
        }
        const attrs = {};
        for (const a of n.attributes) attrs[a.name] = fill(a.value, scope);
        const kids = [];
        build(n.childNodes, scope, kids);
        out.push({ tag, svg: n.namespaceURI === SVG, src: n, attrs, kids });
      }
    }
    return out;
  };
  const setAttrs = (el, attrs) => {
    const old = el.__attrs || {};
    for (const k in old) if (!(k in attrs)) el.removeAttribute(k);
    for (const [k, v] of Object.entries(attrs)) {
      if (k.startsWith('on')) { let e = k.slice(2); if (e === 'change') e = 'input'; el['on' + e] = v || null; }
      else if (k === 'value' && 'value' in el) { if (el.value !== String(v ?? '')) el.value = v ?? ''; }
      else if (v == null || v === false) el.removeAttribute(k);
      else if (old[k] !== v) el.setAttribute(k, v === true ? '' : v);
    }
    el.__attrs = attrs;
  };
  const patch = (parent, want) => {
    want.forEach((w, i) => {
      let have = parent.childNodes[i];
      if (w.tag === undefined) {
        if (!have || have.nodeType !== 3) parent.insertBefore(document.createTextNode(w.text), have || null);
        else if (have.data !== w.text) have.data = w.text;
        return;
      }
      if (!have || have.__src !== w.src) {
        // Drop leftovers of another screen until the matching node, if there is one.
        let later = have;
        while (later && later.__src !== w.src) later = later.nextSibling;
        if (later) { while (parent.childNodes[i] !== later) parent.childNodes[i].remove(); have = later; }
        else {
          have = w.svg ? document.createElementNS(SVG, w.tag) : document.createElement(w.tag);
          have.__src = w.src;
          parent.insertBefore(have, parent.childNodes[i] || null);
        }
      }
      setAttrs(have, w.attrs);
      patch(have, w.kids);
    });
    while (parent.childNodes.length > want.length) parent.lastChild.remove();
  };
  window.DCLogic = class {
    constructor(props) { this.props = props; this.state = {}; }
    setState(next) {
      const prev = this.state;
      this.state = { ...prev, ...(typeof next === 'function' ? next(prev, this.props) : next) };
      this.__draw();
      if (this.componentDidUpdate) this.componentDidUpdate(this.props, prev);
    }
    forceUpdate() { this.__draw(); }
  };
  document.addEventListener('DOMContentLoaded', () => {
    const src = document.querySelector('x-dc');
    const helmet = src.querySelector('helmet');
    while (helmet && helmet.firstChild) document.head.appendChild(helmet.firstChild);
    const meta = document.createElement('meta');
    meta.name = 'viewport';
    meta.content = 'width=device-width, initial-scale=1, viewport-fit=cover';
    document.head.appendChild(meta);
    const code = document.querySelector('[data-dc-script]').textContent;
    const Component = new Function('DCLogic', code + '\nreturn Component;')(window.DCLogic);
    const root = document.createElement('div');
    src.replaceWith(root);
    const app = new Component({});
    app.__draw = () => patch(root, build(src.childNodes, app.renderVals(), []));
    app.__draw();
    if (app.componentDidMount) app.componentDidMount();
  });
})();

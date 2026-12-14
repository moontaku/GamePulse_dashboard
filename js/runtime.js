// GamePulse 대시보드 정적 실행기
// data/ 폴더의 CSV를 불러와 계산(calc)과 그리기(draw)를 연결한다. 서버 없이 정적 호스팅에서 동작한다.
(function () {
  const FILES = {
    users: 'data/synthetic_users.csv',
    sessions: 'data/synthetic_sessions.csv',
    payments: 'data/synthetic_payments.csv',
    cmp: 'data/conversion_comparison.csv',
    decomp: 'data/decomposition.csv',
    sqlcheck: 'data/sql_check.csv',
  };
  const DEFP = { bs: '2026-11-16', be: '2026-11-22', as: '2026-11-23', ae: '2026-11-29', group: 'total', order: 'comp' };
  const RAW = {}, calcs = {}, draws = {}, onDatas = [];
  let params = Object.assign({}, DEFP), cache = {}, loaded = false;

  function val(id) {
    if (RAW[id]) return RAW[id];
    if (id in cache) return cache[id];
    const c = calcs[id];
    if (!c) return undefined;
    const ins = c.inputs.map(val);
    if (ins.some((v) => v === undefined)) return undefined;
    return (cache[id] = c.fn(...ins));
  }

  function render() {
    onDatas.forEach((f) => f());
    for (const [name, fn] of Object.entries(draws)) {
      document.querySelectorAll('[data-draw="' + name + '"]').forEach((el) => {
        if (el.closest('[hidden]')) return;
        try { fn(el); } catch (e) { console.error('draw ' + name, e); }
      });
    }
  }

  window.dash = {
    data(id) {
      if (!loaded) return { status: 'loading', data: [] };
      const v = val(id);
      return v === undefined ? { status: 'missing', data: [] } : { status: 'ok', data: v };
    },
    calc(id, o) { calcs[id] = o; },
    draw(name, fn) { draws[name] = fn; },
    onData(fn) { onDatas.push(fn); },
    params() { return Object.assign({}, params); },
    setParams(o) { Object.assign(params, o); cache = {}; render(); },
    resetParams() { params = Object.assign({}, DEFP); cache = {}; render(); },
    setLink(id) { history.replaceState(null, '', '#' + id); setTimeout(render, 0); },
  };

  async function load() {
    const status = document.getElementById('load-status');
    try {
      const texts = await Promise.all(Object.entries(FILES).map(async ([id, url]) => {
        const r = await fetch(url);
        if (!r.ok) throw new Error(url + ' ' + r.status);
        return [id, await r.text()];
      }));
      for (const [id, t] of texts) RAW[id] = d3.csvParse(t);
      loaded = true;
      if (status) status.hidden = true;
      render();
    } catch (e) {
      console.error(e);
      if (status) { status.hidden = false; status.textContent = '데이터를 불러오지 못했다. 페이지를 새로고침하거나, 로컬에서는 간단한 웹 서버로 열어야 한다.'; }
    }
  }

  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => loaded && render(), 150); });
  window.addEventListener('DOMContentLoaded', () => { render(); load(); });
})();

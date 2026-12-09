/* @ds-bundle: {"format":4,"namespace":"SetAside","components":[{"name":"Button"},{"name":"IconButton"},{"name":"TextField"},{"name":"AmountField"},{"name":"TextArea"},{"name":"Segmented"},{"name":"ChoiceChips"},{"name":"PaydayPicker"},{"name":"FilterChip"},{"name":"Chip"},{"name":"ProgressBar"},{"name":"Note"},{"name":"Banner"},{"name":"SpendCard"},{"name":"MoneyMath"},{"name":"Totals"},{"name":"Section"},{"name":"ListRow"},{"name":"IconTile"},{"name":"Avatar"},{"name":"EmptyState"},{"name":"Skeleton"},{"name":"Toast"},{"name":"Sheet"},{"name":"Modal"},{"name":"ConfirmDialog"},{"name":"Logo"},{"name":"AppBar"},{"name":"SideNav"},{"name":"Icon"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  var useState = React.useState;
  function cx() { var out = []; for (var i = 0; i < arguments.length; i++) { if (arguments[i]) out.push(arguments[i]); } return out.join(' '); }
  function omit(o, keys) { var r = {}; for (var k in o) { if (Object.prototype.hasOwnProperty.call(o, k) && keys.indexOf(k) < 0) r[k] = o[k]; } return r; }

  /* ---------- Icon: 24px stroke icons used across the app ---------- */
  var PATHS = {
    menu: 'M4 7h16M4 12h16M4 17h16', x: 'M6 6l12 12M18 6 6 18', plus: 'M12 5v14M5 12h14', back: 'M15 18l-6-6 6-6', chevron: 'M9 6l6 6-6 6', down: 'M6 9l6 6 6-6',
    home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z', activity: 'M4 6h16M4 12h16M4 18h10',
    bill: 'M7 3h10a1 1 0 0 1 1 1v17l-3-2-3 2-3-2-3 2V4a1 1 0 0 1 1-1zM9 8h6M9 12h6', debt: 'M17 3l4 4-4 4M3 7h18M7 21l-4-4 4-4M21 17H3',
    income: 'M3 7h18v12H3zM3 11h18M7 15h4', settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 2.9-1.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
    logout: 'M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3', edit: 'M4 20h4L19 9l-4-4L4 16zM14 6l4 4', trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
    check: 'M5 12l5 5 9-10', warn: 'M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z', info: 'M12 16v-5M12 8h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
    alert: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v6M12 17h.01', calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', mail: 'M3 5h18v14H3zM3 7l9 6 9-6', lock: 'M5 11h14v10H5zM8 11V8a4 4 0 0 1 8 0v3',
    filter: 'M3 5h18l-7 8v6l-4 2v-8z', tag: 'M3 12V4h8l10 10-8 8zM7.5 7.5h.01', arrowUp: 'M12 19V5M5 12l7-7 7 7', cart: 'M3 4h2l2.4 11h10.2L20 8H6.3M9 20h.01M17 20h.01',
    plan: 'M4 5h16M4 12h16M4 19h10M18 17l2 2 3-3', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', wifiOff: 'M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01M3 3l18 18'
  };
  function Icon(p) {
    var size = p.size || 20;
    return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: p.strokeWidth || 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', className: p.className, style: p.style },
      h('path', { d: PATHS[p.name] || '' }));
  }
  Icon.names = Object.keys(PATHS);

  /* ---------- Button ---------- */
  function Spinner() { return h('span', { className: 'sa-spin', 'aria-hidden': 'true' }); }
  function Button(p) {
    var variant = p.variant || 'primary', size = p.size || 'lg';
    var rest = omit(p, ['variant', 'size', 'loading', 'icon', 'block', 'children', 'className', 'href']);
    var inner = [p.loading ? h(Spinner, { key: 's' }) : (p.icon ? h(Icon, { key: 'i', name: p.icon, size: size === 'sm' ? 16 : 18, strokeWidth: 2.4 }) : null), h('span', { key: 't' }, p.children)];
    var cls = cx('sa-btn', 'sa-btn--' + variant, 'sa-btn--' + size, p.block !== false && size === 'lg' ? 'sa-btn--block' : null, p.className);
    if (p.href) return h('a', Object.assign({ href: p.href, className: cls }, rest), inner);
    return h('button', Object.assign({ type: 'button', className: cls, disabled: p.disabled || p.loading, 'aria-busy': p.loading ? 'true' : undefined }, rest), inner);
  }
  function IconButton(p) {
    var rest = omit(p, ['icon', 'label', 'outlined', 'className', 'size']);
    return h('button', Object.assign({ type: 'button', className: cx('sa-ib', p.outlined && 'sa-ib--outlined', p.className), 'aria-label': p.label, title: p.label }, rest), h(Icon, { name: p.icon, size: p.size || 20, strokeWidth: 2.2 }));
  }

  /* ---------- Fields ---------- */
  var uid = 0; function useId(given) { var s = useState(function () { uid += 1; return given || 'sa-f' + uid; }); return s[0]; }
  function FieldShell(p) {
    var id = p.id;
    return h('div', { className: cx('sa-field', p.className) },
      p.label ? h('label', { className: 'sa-field__label', htmlFor: id }, p.label, p.optional ? h('span', { className: 'sa-field__opt' }, ' · optional') : null) : null,
      p.children,
      p.error ? h('span', { id: id + '-m', className: 'sa-msg', role: 'alert' }, p.error) : (p.hint ? h('span', { id: id + '-m', className: 'sa-hint' }, p.hint) : null));
  }
  function TextField(p) {
    var id = useId(p.id);
    var rest = omit(p, ['id', 'label', 'hint', 'error', 'icon', 'prefix', 'action', 'optional', 'readOnlyValue', 'className', 'size']);
    var box;
    if (p.readOnlyValue != null) {
      box = h('div', { className: 'sa-input sa-input--readonly', id: id, 'aria-readonly': 'true' }, p.icon ? h(Icon, { name: p.icon, size: 18 }) : null, h('span', { className: 'sa-input__ro' }, p.readOnlyValue), h(Icon, { name: 'lock', size: 16 }));
    } else {
      box = h('div', { className: cx('sa-input', p.error && 'sa-input--bad', p.size === 'md' && 'sa-input--md') },
        p.icon ? h(Icon, { name: p.icon, size: 18 }) : null,
        p.prefix ? h('span', { className: 'sa-input__prefix', 'aria-hidden': 'true' }, p.prefix) : null,
        h('input', Object.assign({ id: id, 'aria-invalid': p.error ? 'true' : 'false', 'aria-describedby': (p.error || p.hint) ? id + '-m' : undefined }, rest)),
        p.action ? h('button', { type: 'button', className: 'sa-input__action', onClick: p.action.onClick }, p.action.label) : null);
    }
    return h(FieldShell, { id: id, label: p.label, hint: p.hint, error: p.error, optional: p.optional, className: p.className }, box);
  }
  function TextArea(p) {
    var id = useId(p.id);
    var rest = omit(p, ['id', 'label', 'hint', 'error', 'optional', 'className']);
    return h(FieldShell, { id: id, label: p.label, hint: p.hint, error: p.error, optional: p.optional, className: p.className },
      h('textarea', Object.assign({ id: id, className: cx('sa-textarea', p.error && 'sa-input--bad'), rows: 3 }, rest)));
  }
  function AmountField(p) {
    var id = useId(p.id);
    var rest = omit(p, ['id', 'label', 'error', 'hint', 'currency', 'className']);
    return h('div', { className: cx('sa-amount', p.className) },
      h('label', { className: 'sa-field__label', htmlFor: id }, p.label || 'Amount'),
      h('div', { className: cx('sa-amount__box', p.error && 'sa-amount__box--bad') },
        h('span', { className: 'sa-amount__cur', 'aria-hidden': 'true' }, p.currency || '$'),
        h('input', Object.assign({ id: id, inputMode: 'decimal', autoComplete: 'off', placeholder: '0.00', 'aria-invalid': p.error ? 'true' : 'false', 'aria-describedby': id + '-m' }, rest))),
      p.error ? h('span', { id: id + '-m', className: 'sa-msg', role: 'alert' }, p.error) : (p.hint ? h('span', { id: id + '-m', className: 'sa-hint' }, p.hint) : null));
  }

  /* ---------- Choice controls ---------- */
  function Segmented(p) {
    return h('div', { className: 'sa-seg', role: 'group', 'aria-label': p.label },
      (p.options || []).map(function (o) {
        var v = typeof o === 'string' ? o : o.value, l = typeof o === 'string' ? o : o.label;
        return h('button', { key: v, type: 'button', 'aria-pressed': p.value === v ? 'true' : 'false', onClick: function () { p.onChange && p.onChange(v); } }, l);
      }));
  }
  function ChoiceChips(p) {
    var multi = !!p.multiple;
    function on(v) { return multi ? (p.value || []).indexOf(v) >= 0 : p.value === v; }
    return h('div', { className: 'sa-pills', role: 'group', 'aria-label': p.label },
      (p.options || []).map(function (o) {
        var v = typeof o === 'string' ? o : o.value, l = typeof o === 'string' ? o : o.label;
        return h('button', { key: v, type: 'button', className: 'sa-pill', 'aria-pressed': on(v) ? 'true' : 'false', onClick: function () { p.onChange && p.onChange(v); } }, l);
      }),
      p.onAdd ? h('button', { type: 'button', className: 'sa-pill sa-pill--add', onClick: p.onAdd }, '＋ ', p.addLabel || 'New') : null);
  }
  function ordinal(d) { var s = d % 100; if (s >= 11 && s <= 13) return d + 'th'; return d + (['th', 'st', 'nd', 'rd'][d % 10] || 'th'); }
  function PaydayPicker(p) {
    var days = []; for (var d = 1; d <= 31; d++) days.push(d);
    return h('div', { className: 'sa-field' },
      h('span', { className: 'sa-field__label', id: 'sa-pd-l' }, p.label || 'Payday'),
      h('div', { className: 'sa-days', role: 'radiogroup', 'aria-labelledby': 'sa-pd-l' }, days.map(function (d) {
        return h('button', { key: d, type: 'button', role: 'radio', className: 'sa-pill', 'aria-checked': p.value === d ? 'true' : 'false', 'aria-pressed': p.value === d ? 'true' : 'false', onClick: function () { p.onChange && p.onChange(d); } }, d);
      })),
      h('span', { className: 'sa-hint', 'aria-live': 'polite' }, p.value ? 'Paid on the ' + ordinal(p.value) + ' of every month' : 'Pick the day you usually get paid'),
      p.value >= 29 ? h(Note, { tone: 'info' }, 'Some months don’t have a ' + ordinal(p.value) + ' — then we use the last day of the month.') : null);
  }
  function FilterChip(p) {
    var rest = omit(p, ['active', 'icon', 'children', 'onRemove', 'caret']);
    return h('button', Object.assign({ type: 'button', className: cx('sa-fchip', p.active && 'sa-fchip--on') }, rest),
      p.icon ? h(Icon, { name: p.icon, size: 16 }) : null, p.children,
      p.caret ? h(Icon, { name: 'down', size: 16 }) : null,
      p.onRemove ? h('span', { className: 'sa-fchip__x', 'aria-hidden': 'true' }, '✕') : null);
  }

  /* ---------- Status ---------- */
  var CHIP = { covered: ['positive', 'Covered'], ontrack: ['info', 'On track'], short: ['amber', 'Short'], paid: ['positive', 'Paid'], late: ['danger', 'Late'], pending: ['neutral', 'Pending'], expense: ['neutral', 'Expense'], income: ['positive', 'Income'], bill: ['info', 'Bill'], debt: ['danger', 'Debt'] };
  function Chip(p) {
    var preset = CHIP[p.status] || [p.tone || 'neutral', ''];
    return h('span', { className: 'sa-chip sa-chip--' + preset[0] }, p.children || preset[1]);
  }
  function ProgressBar(p) {
    var pct = Math.max(0, Math.min(100, Math.round((p.value / (p.max || 1)) * 100)));
    return h('div', { className: cx('sa-bar', 'sa-bar--' + (p.tone || 'teal'), p.thin && 'sa-bar--thin'), role: 'img', 'aria-label': p.label || (pct + '%') },
      h('i', { style: { width: Math.max(pct, pct > 0 ? 2 : 0) + '%' } }));
  }
  var NOTE_ICON = { info: 'info', amber: 'warn', positive: 'check', danger: 'warn' };
  function Note(p) {
    var tone = p.tone || 'info';
    return h('div', { className: 'sa-note sa-note--' + tone, role: tone === 'danger' ? 'alert' : undefined }, h(Icon, { name: NOTE_ICON[tone], size: 18 }), h('span', null, p.children));
  }
  function Banner(p) {
    var ok = p.tone === 'success';
    return h('div', { className: cx('sa-banner', ok && 'sa-banner--ok'), role: ok ? 'status' : 'alert' }, h(Icon, { name: ok ? 'check' : 'alert', size: 18, strokeWidth: 2.4 }), h('span', null, p.children));
  }

  /* ---------- Money ---------- */
  function money(v, sign) {
    var s = '$' + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (sign) return (v > 0 ? '+' : v < 0 ? '−' : '') + s;
    return (v < 0 ? '−' : '') + s;
  }
  function MoneyMath(p) {
    return h('div', { className: 'sa-math', 'aria-label': 'How we got this number' },
      (p.rows || []).map(function (r, i) { return h('div', { key: i }, h('span', null, r.label), h('span', null, r.minus ? '− ' + money(Math.abs(r.value)) : money(r.value))); }),
      p.total ? h('div', { className: 'sa-math__tot' }, h('span', null, p.total.label), h('span', { className: p.total.value < 0 ? 'sa-neg' : null }, money(p.total.value))) : null);
  }
  function SpendCard(p) {
    var a = p.available, over = a < 0;
    return h('section', { className: cx('sa-hero', over && 'sa-hero--over', p.size === 'desktop' && 'sa-hero--desk'), 'aria-label': 'You can spend' },
      h('div', { className: 'sa-hero__top' },
        h('span', { className: 'sa-hero__lbl' }, 'You can spend'),
        h('span', { className: cx('sa-hero__num', over && 'sa-neg') }, money(a)),
        p.perDay != null && !over ? h('span', { className: 'sa-hero__sub' }, 'About ', h('b', null, money(p.perDay).replace('.00', '') + ' a day'), ' until payday') : null,
        over ? h('span', { className: 'sa-hero__sub' }, 'You’re ', h('b', null, money(-a) + ' over'), '. Hold off on spending until payday if you can.') : null),
      p.payday ? h('div', { className: 'sa-hero__days' }, h(ProgressBar, { value: p.payday.passed, max: p.payday.total, tone: over ? 'danger' : 'amber', label: p.payday.passed + ' of ' + p.payday.total + ' days to payday have passed' }),
        h('div', { className: 'sa-hero__r' }, h('span', null, p.payday.lastLabel), h('span', null, h('b', null, (p.payday.total - p.payday.passed) + ' days'), ' to payday · ' + p.payday.nextLabel))) : null,
      h(MoneyMath, { rows: [{ label: 'In your account', value: p.actual }, { label: 'Set aside for bills', value: p.reserved, minus: true }, { label: 'You owe', value: p.owed, minus: true }], total: { label: 'Free to spend', value: a } }));
  }
  function Totals(p) {
    return h('div', { className: 'sa-totals', style: { gridTemplateColumns: 'repeat(' + (p.items || []).length + ', 1fr)' } },
      (p.items || []).map(function (it, i) { return h('div', { key: i }, h('span', null, it.label), h('span', { className: it.tone === 'positive' ? 'sa-pos' : it.tone === 'danger' ? 'sa-neg' : null }, it.value)); }));
  }

  /* ---------- Lists ---------- */
  function Section(p) {
    return h('section', { className: 'sa-sec' },
      h('div', { className: 'sa-sec__head' }, h('h2', null, p.title), p.action ? h('a', { href: p.action.href || '#', onClick: p.action.onClick }, p.action.label) : null),
      h('div', { className: p.plain ? null : 'sa-list' }, p.children));
  }
  function IconTile(p) { return h('span', { className: cx('sa-tile', p.tone && 'sa-tile--' + p.tone) }, p.icon ? h(Icon, { name: p.icon, size: 20 }) : p.children); }
  function Avatar(p) { return h('span', { className: cx('sa-avatar', p.tone && 'sa-tile--' + p.tone), 'aria-label': p.label }, (p.name || '?').trim().charAt(0).toUpperCase()); }
  function ListRow(p) {
    var tag = p.href ? 'a' : (p.onClick ? 'button' : 'div');
    var props = { className: cx('sa-row', p.selected && 'sa-row--cur'), href: p.href, onClick: p.onClick, type: tag === 'button' ? 'button' : undefined, 'aria-current': p.selected ? 'true' : undefined };
    return h(tag, props,
      p.leading || (p.icon ? h(IconTile, { icon: p.icon, tone: p.iconTone }) : null),
      h('span', { className: 'sa-row__main' }, h('span', { className: 'sa-row__title' }, p.title), p.subtitle ? h('span', { className: 'sa-row__sub' }, p.subtitle) : null,
        p.progress ? h(ProgressBar, { value: p.progress.value, max: p.progress.max, tone: p.progress.tone, thin: true }) : null),
      (p.amount != null || p.trailing) ? h('span', { className: 'sa-row__end' }, p.amount != null ? h('span', { className: cx('sa-row__amt', p.amount > 0 && 'sa-pos') }, money(p.amount, true)) : null, p.trailing) : null);
  }

  /* ---------- Feedback ---------- */
  function EmptyState(p) {
    return h('section', { className: 'sa-empty' }, p.icon ? h('span', { className: 'sa-empty__icon sa-tile--' + (p.tone || 'teal') }, h(Icon, { name: p.icon, size: 26 })) : null,
      h('h2', null, p.title), p.children ? h('p', null, p.children) : null, p.action || null);
  }
  function Skeleton(p) {
    if (p.variant === 'rows') {
      var rows = []; for (var i = 0; i < (p.count || 3); i++) rows.push(h('div', { key: i, className: 'sa-row' }, h('span', { className: 'sa-skel', style: { width: 40, height: 40, borderRadius: 12 } }), h('span', { className: 'sa-row__main', style: { gap: 8 } }, h('span', { className: 'sa-skel', style: { height: 12, width: '60%' } }), h('span', { className: 'sa-skel', style: { height: 10, width: '40%' } }))));
      return h('div', { className: 'sa-list', role: 'status', 'aria-label': p.label || 'Loading' }, rows);
    }
    return h('span', { className: 'sa-skel', style: { width: p.width || '100%', height: p.height || 14, borderRadius: p.radius } });
  }
  function Toast(p) {
    return h('div', { className: 'sa-toast', role: 'status' }, h('span', { className: 'sa-toast__dot' }, h(Icon, { name: 'check', size: 14, strokeWidth: 3 })), h('span', { style: { flex: 1 } }, p.children), p.onUndo ? h('button', { type: 'button', className: 'sa-link', onClick: p.onUndo }, 'Undo') : null);
  }

  /* ---------- Overlays ---------- */
  function Sheet(p) {
    if (p.open === false) return null;
    return h('div', { className: 'sa-overlay' }, h('div', { className: 'sa-scrim', onClick: p.onClose }),
      h('div', { className: 'sa-sheet', role: p.alert ? 'alertdialog' : 'dialog', 'aria-modal': 'true', 'aria-label': p.title },
        h('span', { className: 'sa-sheet__grab', 'aria-hidden': 'true' }),
        p.title ? h('div', { className: 'sa-dlg__head' }, h('h2', null, p.title), p.onClose && !p.alert ? h(IconButton, { icon: 'x', label: 'Close', onClick: p.onClose }) : null) : null,
        p.children));
  }
  function Modal(p) {
    if (p.open === false) return null;
    return h('div', { className: 'sa-overlay sa-overlay--center' }, h('div', { className: 'sa-scrim', onClick: p.onClose }),
      h('div', { className: 'sa-modal', role: p.alert ? 'alertdialog' : 'dialog', 'aria-modal': 'true', 'aria-label': p.title, style: p.width ? { width: p.width } : null },
        p.title ? h('div', { className: 'sa-dlg__head' }, h('h2', null, p.title), p.onClose && !p.alert ? h(IconButton, { icon: 'x', label: 'Close', onClick: p.onClose }) : null) : null,
        p.children));
  }
  function ConfirmDialog(p) {
    var Wrap = p.layout === 'modal' ? Modal : Sheet;
    var body = [h('p', { key: 'b', className: 'sa-dlg__text' }, p.children)];
    var btns = p.blocked
      ? [p.secondaryHref ? h(Button, { key: 's', variant: 'ghost', href: p.secondaryHref }, p.secondaryLabel || 'See them') : null, h(Button, { key: 'c', variant: 'text', onClick: p.onCancel }, 'Close')]
      : [h(Button, { key: 'd', variant: 'danger-solid', onClick: p.onConfirm }, p.confirmLabel || 'Delete'), h(Button, { key: 'k', variant: 'ghost', onClick: p.onCancel }, p.cancelLabel || 'Keep it')];
    return h(Wrap, { title: p.title, alert: true, onClose: p.onCancel, width: 460 }, body, h('div', { className: cx('sa-dlg__btns', p.layout === 'modal' && 'sa-dlg__btns--row') }, btns));
  }

  /* ---------- Navigation ---------- */
  function Logo(p) {
    return h('span', { className: cx('sa-logo', p.small && 'sa-logo--sm') }, h('i', { 'aria-hidden': 'true' }, h('b'), h('b'), h('b')), p.mark ? null : 'Set Aside');
  }
  function AppBar(p) {
    return h('header', { className: 'sa-appbar' },
      p.back ? h('a', { className: 'sa-ib', href: p.back, 'aria-label': 'Back' }, h(Icon, { name: 'back', size: 22, strokeWidth: 2.2 })) : (p.onClose ? h(IconButton, { icon: 'x', label: 'Close', onClick: p.onClose }) : h(IconButton, { icon: 'menu', label: 'Open menu', onClick: p.onMenu })),
      p.title ? h('h1', null, p.title) : h(Logo),
      p.end || h('span', { style: { width: 44 } }));
  }
  var NAV = [['home', 'Home'], ['activity', 'Activity'], ['bill', 'Bills'], ['debt', 'Debts'], ['income', 'Income']];
  function SideNav(p) {
    return h('nav', { className: 'sa-side', 'aria-label': 'Main' },
      h('span', { style: { padding: '4px 8px' } }, h(Logo)),
      h(Button, { size: 'md', icon: 'plus', block: true, className: 'sa-btn--block', onClick: p.onAdd }, 'Add expense'),
      h('div', { className: 'sa-nav' }, NAV.map(function (n) {
        var badge = p.badges && p.badges[n[1]];
        return h('a', { key: n[1], href: '#', 'aria-current': p.current === n[1] ? 'page' : undefined }, h(Icon, { name: n[0] }), n[1], badge ? h('span', { className: 'sa-nav__badge' }, badge) : null);
      })),
      h('div', { className: 'sa-nav sa-nav--foot' },
        h('a', { href: '#', 'aria-current': p.current === 'Settings' ? 'page' : undefined }, h(Icon, { name: 'settings' }), 'Settings'),
        h('a', { href: '#' }, h(Icon, { name: 'logout' }), 'Log out')));
  }

  var api = { Button: Button, IconButton: IconButton, TextField: TextField, AmountField: AmountField, TextArea: TextArea, Segmented: Segmented, ChoiceChips: ChoiceChips, PaydayPicker: PaydayPicker, FilterChip: FilterChip, Chip: Chip, ProgressBar: ProgressBar, Note: Note, Banner: Banner, SpendCard: SpendCard, MoneyMath: MoneyMath, Totals: Totals, Section: Section, ListRow: ListRow, IconTile: IconTile, Avatar: Avatar, EmptyState: EmptyState, Skeleton: Skeleton, Toast: Toast, Sheet: Sheet, Modal: Modal, ConfirmDialog: ConfirmDialog, Logo: Logo, AppBar: AppBar, SideNav: SideNav, Icon: Icon, formatMoney: money };
  window.SetAside = Object.assign(window.SetAside || {}, api);
})();

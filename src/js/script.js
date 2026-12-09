(function () {
    // ---------- Roteador de páginas ----------
    var PAGES = ['inicio', 'projetos', 'habilidades', 'sobre', 'contato'];
    var TITLES = {
        inicio: 'Portfólio Caico Santos',
        projetos: 'Projetos — Caico Santos',
        habilidades: 'Habilidades — Caico Santos',
        sobre: 'Sobre mim — Caico Santos',
        contato: 'Contato — Caico Santos'
    };
    var pageEls = {};
    PAGES.forEach(function (id) { pageEls[id] = document.getElementById(id); });
    var navLinks = document.querySelectorAll('[data-page-link]');

    function pageFromHash() {
        var h = (window.location.hash || '').replace(/^#\/?/, '').trim();
        return PAGES.indexOf(h) !== -1 ? h : 'inicio';
    }
    function closeMobileMenu() {
        var navEl = document.getElementById('navLinks');
        var btnEl = document.getElementById('menuBtn');
        if (navEl) navEl.classList.remove('open');
        if (btnEl) { btnEl.setAttribute('aria-expanded', 'false'); btnEl.setAttribute('aria-label', 'Abrir menu'); }
    }
    function showPage(pageId) {
        if (PAGES.indexOf(pageId) === -1) pageId = 'inicio';
        PAGES.forEach(function (id) {
            var el = pageEls[id];
            if (!el) return;
            var isActive = id === pageId;
            el.classList.toggle('active', isActive);
            if (isActive) { el.removeAttribute('hidden'); } else { el.setAttribute('hidden', ''); }
        });
        navLinks.forEach(function (link) {
            var isCurrent = link.getAttribute('data-page-link') === pageId && link.closest('#navLinks');
            if (link.closest('#navLinks')) {
                link.classList.toggle('active', link.getAttribute('data-page-link') === pageId);
                if (link.getAttribute('data-page-link') === pageId) { link.setAttribute('aria-current', 'page'); } else { link.removeAttribute('aria-current'); }
            }
        });
        document.title = TITLES[pageId] || TITLES.inicio;
        closeMobileMenu();
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        // Foco acessível no título da página
        var activeEl = pageEls[pageId];
        if (activeEl) {
            var heading = activeEl.querySelector('h1, h2');
            if (heading) { heading.setAttribute('tabindex', '-1'); }
        }
    }
    // Cliques em qualquer link de página
    document.addEventListener('click', function (e) {
        var link = e.target.closest('[data-page-link]');
        if (!link) return;
        var target = link.getAttribute('data-page-link');
        if (!target) return;
        e.preventDefault();
        if (pageFromHash() === target && (window.location.hash === '#' + target)) {
            showPage(target);
        } else {
            window.location.hash = target;
            // hashchange também chama showPage; chamar aqui garante troca imediata
            showPage(target);
        }
    });
    window.addEventListener('hashchange', function () { showPage(pageFromHash()); });
    // Página inicial a partir da URL (#projetos, #sobre, etc.)
    showPage(pageFromHash());

    // Menu mobile
    var btn = document.getElementById('menuBtn');
    var nav = document.getElementById('navLinks');
    btn.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });

    // Ano atual no rodapé
    document.getElementById('year').textContent = new Date().getFullYear();

    // Contadores dos KPIs (formato pt-BR, com vírgula decimal)
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function formatPtBr(value, decimals) {
        return value.toFixed(decimals).replace('.', ',');
    }
    function animateCount(el) {
        var target = parseFloat(el.getAttribute('data-count'));
        var decimals = parseInt(el.getAttribute('data-decimals'), 10) || 0;
        if (reduceMotion) { el.textContent = formatPtBr(target, decimals); return; }
        var duration = 1100, start = null;
        function tick(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / duration, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = formatPtBr(target * eased, decimals);
            if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }
    var counters = document.querySelectorAll('[data-count]');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) { animateCount(entry.target); io.unobserve(entry.target); }
            });
        }, { threshold: 0.4 });
        counters.forEach(function (el) { io.observe(el); });
    } else {
        counters.forEach(animateCount);
    }
})();

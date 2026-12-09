(function () {
    // Menu mobile
    var btn = document.getElementById('menuBtn');
    var nav = document.getElementById('navLinks');
    btn.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
    nav.addEventListener('click', function (e) {
        if (e.target.closest('a')) {
            nav.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
        }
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

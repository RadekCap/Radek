document.addEventListener('DOMContentLoaded', () => {
    const tabs = Array.from(document.querySelectorAll('.page-tab'));
    const panels = Array.from(document.querySelectorAll('.tab-panel'));

    function panelForHash() {
        const id = decodeURIComponent(window.location.hash.slice(1));
        const target = id ? document.getElementById(id) : null;
        return target?.closest('.tab-panel') || panels[0];
    }

    function activateFromHash(scrollToTarget = true) {
        const activePanel = panelForHash();
        panels.forEach(panel => {
            panel.hidden = panel !== activePanel;
        });
        tabs.forEach(tab => {
            const selected = tab.getAttribute('aria-controls') === activePanel.id;
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
        });
        document.documentElement.classList.add('tabs-ready');

        const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
        if (scrollToTarget && target && target !== activePanel) {
            requestAnimationFrame(() => target.scrollIntoView());
        }
    }

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', event => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            const hash = tab.getAttribute('href');
            if (window.location.hash !== hash) {
                window.history.pushState(null, '', hash);
            }
            activateFromHash(false);
        });

        tab.addEventListener('keydown', event => {
            let nextIndex;
            if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
            if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
            if (event.key === 'Home') nextIndex = 0;
            if (event.key === 'End') nextIndex = tabs.length - 1;
            if (nextIndex === undefined) return;
            event.preventDefault();
            tabs[nextIndex].focus();
            tabs[nextIndex].click();
        });
    });

    window.addEventListener('hashchange', () => activateFromHash());
    window.addEventListener('popstate', () => activateFromHash());
    activateFromHash();
});

document.getElementById("year").textContent = new Date().getFullYear();

const rows = document.querySelectorAll(".lines__row");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduced || !("IntersectionObserver" in window)) {
    rows.forEach((r) => r.classList.add("is-visible"));
} else {
    const io = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    io.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 },
    );
    rows.forEach((r, i) => {
        r.style.transitionDelay = `${(i % 5) * 60}ms`;
        io.observe(r);
    });
}

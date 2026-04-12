// VARIÁVEIS (Tech Forge)
const nomeJogo = "Meteor Rush";
const anoLancamento = 2026;
const genero = "Ação";
const vidas = 3;
const moedas = 0;

// IDADE (prompt obrigatório)
let idade = prompt("Digite sua idade:");

if (idade >= 18) {
    alert("Acesso liberado!");
    document.getElementById("conteudoSensivel").classList.remove("blur");
} else {
    alert("Acesso negado!");
}

// SAUDAÇÃO + abre quadro de avaliação por estrelas
function saudar() {
    const nomeInput = document.getElementById("nome");
    const msgEl = document.getElementById("msg");
    const nome = (nomeInput && nomeInput.value) ? nomeInput.value.trim() : "";

    if (!nome) {
        msgEl.innerText = "Por favor, digite seu nome.";
        return;
    }

    msgEl.innerText = "Prazer, " + nome + "! Vamos lá!";
    abrirFeedbackEstrelas();
}

let feedbackRatingSelecionada = 0;

function abrirFeedbackEstrelas() {
    const overlay = document.getElementById("feedbackOverlay");
    if (!overlay) return;

    feedbackRatingSelecionada = 0;
    atualizarEstrelasVisuais(0);
    const resultEl = document.getElementById("feedbackResult");
    if (resultEl) {
        resultEl.textContent = "";
        resultEl.hidden = true;
    }

    const sugestoesWrap = document.getElementById("feedbackSugestoesWrap");
    const sugestoesInput = document.getElementById("feedbackSugestoes");
    const emailWrap = document.getElementById("feedbackEmailWrap");
    const emailInput = document.getElementById("feedbackEmail");
    const emailErro = document.getElementById("feedbackEmailErro");
    const concluirBtn = document.getElementById("feedbackConcluir");

    if (sugestoesWrap) sugestoesWrap.hidden = true;
    if (sugestoesInput) sugestoesInput.value = "";
    if (emailWrap) emailWrap.hidden = true;
    if (emailInput) emailInput.value = "";
    if (emailErro) {
        emailErro.hidden = true;
        emailErro.textContent = "";
    }
    if (concluirBtn) concluirBtn.disabled = true;

    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function fecharFeedbackEstrelas() {
    const overlay = document.getElementById("feedbackOverlay");
    if (!overlay) return;

    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

function atualizarEstrelasVisuais(n) {
    document.querySelectorAll(".feedback-star").forEach(function (btn) {
        const v = parseInt(btn.getAttribute("data-rating"), 10);
        btn.classList.toggle("is-active", v <= n);
    });
}

function emailFeedbackValido(valor) {
    const t = (valor || "").trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t);
}

function atualizarBotaoConcluir() {
    const emailInput = document.getElementById("feedbackEmail");
    const concluirBtn = document.getElementById("feedbackConcluir");
    if (!concluirBtn || !emailInput) return;

    const ok =
        feedbackRatingSelecionada > 0 &&
        emailFeedbackValido(emailInput.value);
    concluirBtn.disabled = !ok;
}

function initFeedbackEstrelas() {
    const overlay = document.getElementById("feedbackOverlay");
    const starsWrap = document.getElementById("feedbackStars");
    const concluirBtn = document.getElementById("feedbackConcluir");
    const resultEl = document.getElementById("feedbackResult");
    const emailWrap = document.getElementById("feedbackEmailWrap");
    const emailInput = document.getElementById("feedbackEmail");
    const emailErro = document.getElementById("feedbackEmailErro");

    if (!overlay || !starsWrap) return;

    starsWrap.querySelectorAll(".feedback-star").forEach(function (btn) {
        const rating = parseInt(btn.getAttribute("data-rating"), 10);

        btn.addEventListener("mouseenter", function () {
            atualizarEstrelasVisuais(rating);
        });

        btn.addEventListener("mouseleave", function () {
            atualizarEstrelasVisuais(feedbackRatingSelecionada);
        });

        btn.addEventListener("click", function () {
            feedbackRatingSelecionada = rating;
            atualizarEstrelasVisuais(rating);
            if (resultEl) {
                resultEl.hidden = false;
                resultEl.textContent =
                    "Obrigado! Nota: " +
                    rating +
                    " " +
                    (rating === 1 ? "estrela" : "estrelas") +
                    ". Se quiser, escreva uma sugestão abaixo; depois informe seu e-mail para novidades.";
            }
            const sugestoesWrapEl = document.getElementById("feedbackSugestoesWrap");
            if (sugestoesWrapEl) sugestoesWrapEl.hidden = false;
            if (emailWrap) emailWrap.hidden = false;
            if (emailErro) {
                emailErro.hidden = true;
                emailErro.textContent = "";
            }
            atualizarBotaoConcluir();
            const sugestoesTa = document.getElementById("feedbackSugestoes");
            if (sugestoesTa) sugestoesTa.focus();
        });
    });

    if (emailInput) {
        emailInput.addEventListener("input", function () {
            if (emailErro) {
                emailErro.hidden = true;
                emailErro.textContent = "";
            }
            atualizarBotaoConcluir();
        });
    }

    if (concluirBtn) {
        concluirBtn.addEventListener("click", function () {
            if (feedbackRatingSelecionada < 1) return;

            const emailVal = emailInput ? emailInput.value.trim() : "";
            if (!emailFeedbackValido(emailVal)) {
                if (emailErro) {
                    emailErro.hidden = false;
                    emailErro.textContent = "Digite um e-mail válido.";
                }
                return;
            }

            const sugestoesTa = document.getElementById("feedbackSugestoes");
            const sugestoesVal = sugestoesTa ? sugestoesTa.value.trim() : "";

            try {
                localStorage.setItem(
                    "meteorRush_feedback",
                    JSON.stringify({
                        nota: feedbackRatingSelecionada,
                        sugestoes: sugestoesVal,
                        email: emailVal,
                        quando: new Date().toISOString()
                    })
                );
            } catch (e) {
                /* ignore quota / private mode */
            }

            fecharFeedbackEstrelas();
            const msgFora = document.getElementById("msg");
            if (msgFora) {
                msgFora.textContent =
                    "Cadastro recebido! Enviaremos novidades para o email: " + emailVal + ".";
            }
        });
    }

    overlay.addEventListener("click", function (e) {
        if (e.target === overlay) {
            fecharFeedbackEstrelas();
        }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && overlay.classList.contains("is-open")) {
            fecharFeedbackEstrelas();
        }
    });
}

initFeedbackEstrelas();

// TEMA
function toggleTema() {
    let body = document.body;
    let btn = document.getElementById("temaBtn");

    body.classList.toggle("light");

    if (body.classList.contains("light")) {
        btn.innerText = "☀️ Modo Claro";
    } else {
        btn.innerText = "🌙 Modo Escuro";
    }
}

// LANÇAMENTO AUTOMÁTICO
let anoAtual = new Date().getFullYear();

if (anoAtual == anoLancamento) {
    alert("SEJA BEM VINDO !!!");
}


const carouselTrack = document.getElementById('carouselTrack');
const carouselItems = document.querySelectorAll('.carousel-item');

if (carouselTrack && carouselItems.length > 0) {
    const carouselContainer = carouselTrack.parentElement;
    let carouselIndex = 0;
    const slideCount = carouselItems.length;

    function slideWidthPx() {
        return carouselContainer.clientWidth;
    }

    function applySlideWidths() {
        const w = slideWidthPx();
        carouselItems.forEach((item) => {
            item.style.flex = `0 0 ${w}px`;
            item.style.minWidth = `${w}px`;
            item.style.maxWidth = `${w}px`;
        });
    }

    function goToSlide(i) {
        const w = slideWidthPx();
        carouselTrack.style.transform = `translateX(-${i * w}px)`;
    }

    function layoutCarousel() {
        applySlideWidths();
        goToSlide(carouselIndex);
    }

    function advanceCarousel() {
        carouselIndex = (carouselIndex + 1) % slideCount;
        goToSlide(carouselIndex);
    }

    layoutCarousel();

    if (typeof ResizeObserver !== 'undefined') {
        new ResizeObserver(() => layoutCarousel()).observe(carouselContainer);
    } else {
        window.addEventListener('resize', layoutCarousel);
    }

    setInterval(advanceCarousel, 3000);
}
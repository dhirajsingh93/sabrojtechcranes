/* =====================================================
   VISION / MISSION: border animation on view
===================================================== */
/* =====================================================
   VISION / MISSION: scroll pe square -> circle
===================================================== */
/* =====================================================
   VISION / MISSION: view pe circle animation (2s)
===================================================== */

(() => {
    const panels = document.querySelectorAll(".vision-panel");
    if (!panels.length) return;

    if (
        !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        panels.forEach(panel => panel.classList.add("in-view"));
        return;
    }

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                entry.target.classList.toggle("in-view", entry.isIntersecting);
            });
        },
        { threshold: 0.55 }
    );

    panels.forEach(panel => observer.observe(panel));
})();

        /* =====================================================
           ELEMENTS
        ===================================================== */

        const nav =
            document.getElementById("nav");

        const updateScrolledHeader = () => {
            nav.classList.toggle("scrolled", window.scrollY > 8);
        };

        updateScrolledHeader();
        window.addEventListener("scroll", updateScrolledHeader, { passive: true });

        const burger =
            document.getElementById("burger");

        const menu =
            document.getElementById("menu");

        const scrim =
            document.getElementById("scrim");

        const dropdowns =
            [...document.querySelectorAll(".has-dd")];

        const exploreTrigger =
            document.getElementById("exploreTrigger");

        const headerExploreTrigger =
            document.getElementById("headerExploreTrigger");

        const explorePanel =
            document.getElementById("explorePanel");

        const exploreClose =
            document.getElementById("exploreClose");

        const searchTrigger =
            document.getElementById("searchTrigger");

        const headerSearchTrigger =
            document.getElementById("headerSearchTrigger");

        const searchPanel =
            document.getElementById("searchPanel");

        const searchClose =
            document.getElementById("searchClose");

        const siteSearch =
            document.getElementById("siteSearch");

        const searchResultsSection =
            document.getElementById("searchResultsSection");

        const searchResults =
            document.getElementById("searchResults");

        const searchResultsEmpty =
            document.getElementById("searchResultsEmpty");

        const searchResultCount =
            document.getElementById("searchResultCount");

        const imageLightbox =
            document.getElementById("imageLightbox");

        const imageLightboxPhoto =
            document.getElementById("imageLightboxPhoto");

        const imageLightboxCaption =
            document.getElementById("imageLightboxCaption");

        const imageLightboxClose =
            document.getElementById("imageLightboxClose");

        document.querySelectorAll("[data-lightbox]").forEach(
            trigger => {

                trigger.addEventListener(
                    "click",
                    () => {

                        const sourceImage = trigger.querySelector("img");

                        if (!sourceImage)
                            return;

                        imageLightboxPhoto.src = sourceImage.currentSrc || sourceImage.src;
                        imageLightboxPhoto.alt = sourceImage.alt;
                        imageLightboxCaption.textContent = sourceImage.alt;
                        imageLightbox.showModal();

                    }
                );

            }
        );


        imageLightboxClose.addEventListener(
            "click",
            () => imageLightbox.close()
        );

        imageLightbox.addEventListener(
            "click",
            event => {

                if (event.target === imageLightbox)
                    imageLightbox.close();

            }
        );


        const hero =
            document.getElementById("hero");

        const video =
            document.getElementById("heroVideo");

        const pauseButton =
            document.getElementById("heroPause");

        const megaTabs =
            document.querySelectorAll(".mega-tab");

        const megaContents =
            document.querySelectorAll(".mega-tab-content");


        const popularSearchButtons =
            document.querySelectorAll(
                ".popular-searches button"
            );

        const popularSearchSections =
            document.querySelectorAll(
                "#searchPanel .search-section:not(.search-results-section)"
            );

        const normalizeSearchText = text =>
            text
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, " ")
                .trim();

        const searchEntries = [
            ...document.querySelectorAll(
                ".hero, .about-section, .product-card, .strengths-section, .stories-section, .certifications-section"
            )
        ].map(
            element => {

                const heading = element.querySelector(
                    "h1, h2, h3, .link, .cta, strong"
                );

                const title = heading
                    ? heading.textContent.trim().replace(/\s+/g, " ")
                    : element.textContent.trim().replace(/\s+/g, " ");

                const section = element.closest("section");
                const titleKey = normalizeSearchText(title);

                let target = element.id
                    ? document.getElementById(element.id)
                    : section;

                let href = null;
                let type = "Page";

                if (element.classList.contains("product-card")) {
                    href = element.id
                        ? `#${element.id}`
                        : element.querySelector(".product-card__link")?.href;
                    type = "Product";
                } else if (element.classList.contains("hero")) {
                    type = "Page";
                } else if (element.classList.contains("strengths-section")) {
                    type = "Capability";
                } else if (element.classList.contains("about-section")) {
                    type = "About";
                }

                const excerpt = element.querySelector("p, small")?.textContent
                    .trim()
                    .replace(/\s+/g, " ") || element.textContent.trim().replace(/\s+/g, " ");

                const content = element.textContent.trim().replace(/\s+/g, " ");

                return {
                    title,
                    excerpt,
                    content,
                    titleKey,
                    searchText: normalizeSearchText(`${title} ${content}`),
                    target,
                    href,
                    type
                };

            }
        ).filter(
            entry => entry.title && entry.searchText
        );


        /* =====================================================
           DEVICE CHECK
        ===================================================== */

        const isDesktop = () => {

            return window.matchMedia(
                "(min-width: 1101px)"
            ).matches;

        };


        /* =====================================================
           SITE SEARCH
        ===================================================== */

        function renderSearchResults(query) {

            const normalizedQuery =
                normalizeSearchText(query);

            searchResults.replaceChildren();

            if (!normalizedQuery) {

                popularSearchSections.forEach(
                    section => {

                        section.hidden = false;

                    }
                );

                searchResultsSection.hidden = true;
                searchResultsEmpty.hidden = true;
                searchResultCount.textContent = "";

                return;

            }


            popularSearchSections.forEach(
                section => {

                    section.hidden = true;

                }
            );

            searchResultsSection.hidden = false;

            const terms =
                normalizedQuery.split(" ").filter(Boolean);

            const matches =
                searchEntries
                    .filter(
                        entry =>
                            terms.every(
                                term => entry.searchText.includes(term)
                            )
                    )
                    .map(
                        entry => {

                            const titleMatches =
                                terms.filter(
                                    term => entry.titleKey.includes(term)
                                ).length;

                            return {
                                entry,
                                score: titleMatches * 4 + (entry.titleKey.includes(normalizedQuery) ? 8 : 0)
                            };

                        }
                    )
                    .sort(
                        (first, second) => second.score - first.score
                    );

            searchResultCount.textContent =
                `${matches.length} ${matches.length === 1 ? "result" : "results"}`;

            searchResultsEmpty.hidden =
                matches.length > 0;

            matches.slice(0, 16).forEach(
                ({ entry }) => {

                    const result =
                        document.createElement("a");

                    const resultType =
                        document.createElement("span");

                    const resultTitle =
                        document.createElement("strong");

                    const resultExcerpt =
                        document.createElement("span");

                    const excerpt =
                        entry.excerpt.length > 170
                            ? `${entry.excerpt.slice(0, 167).trim()}...`
                            : entry.excerpt;

                    result.className = "search-result";
                    result.setAttribute("role", "listitem");
                    resultType.className = "search-result__type";
                    resultType.textContent = entry.type;
                    resultTitle.textContent = entry.title;
                    resultExcerpt.textContent = excerpt;

                    const targetId =
                        entry.target?.id ||
                        entry.target?.querySelector("[id]")?.id;

                    result.href = entry.href || (targetId ? `#${targetId}` : "#");

                    result.append(
                        resultType,
                        resultTitle,
                        resultExcerpt
                    );

                    result.addEventListener(
                        "click",
                        event => {

                            if (entry.target) {

                                event.preventDefault();

                                const target = entry.target;

                                closeSearch();

                                requestAnimationFrame(
                                    () => {

                                        target.scrollIntoView({
                                            behavior: "smooth",
                                            block: "start"
                                        });

                                    }
                                );

                            }

                        }
                    );

                    searchResults.append(result);

                }
            );

        }


        /* =====================================================
           BODY SCROLL
        ===================================================== */

        function updateBodyScroll() {

            const somethingOpen =
                nav.classList.contains("open") ||
                explorePanel.classList.contains("open") ||
                searchPanel.classList.contains("open");

            document.body.classList.toggle(
                "menu-open",
                somethingOpen
            );

        }


        /* =====================================================
           MOBILE DRAWER
        ===================================================== */

        function setDrawer(open) {

            nav.classList.toggle(
                "open",
                open
            );

            burger.setAttribute(
                "aria-expanded",
                String(open)
            );

            burger.setAttribute(
                "aria-label",
                open
                    ? "Close menu"
                    : "Open menu"
            );

            updateBodyScroll();

        }


        burger.addEventListener(
            "click",
            e => {

                e.stopPropagation();

                if (isDesktop()) {

                    toggleExplore();

                    return;

                }

                if (explorePanel.classList.contains("open")) {

                    closeExplore();

                    return;

                }

                setDrawer(
                    !nav.classList.contains("open")
                );

            }
        );


        document
            .getElementById("close")
            .addEventListener(
                "click",
                () => {

                    setDrawer(false);

                }
            );


        scrim.addEventListener(
            "click",
            () => {

                setDrawer(false);

            }
        );


        /* =====================================================
           NORMAL DROPDOWNS
        ===================================================== */

        function setOpen(
            li,
            open
        ) {

            li.classList.toggle(
                "open",
                open
            );

            const button =
                li.querySelector("button");

            if (button) {

                button.setAttribute(
                    "aria-expanded",
                    String(open)
                );

            }

        }


        function closeAll(
            except = null
        ) {

            dropdowns.forEach(
                li => {

                    if (li !== except) {

                        setOpen(
                            li,
                            false
                        );

                    }

                }
            );

        }


        dropdowns.forEach(
            li => {

                const button =
                    li.querySelector("button");

                let closeTimer;


                button.addEventListener(
                    "click",
                    e => {

                        e.stopPropagation();

                        const willOpen =
                            !li.classList.contains(
                                "open"
                            );

                        closeAll(li);

                        setOpen(
                            li,
                            willOpen
                        );

                    }
                );


                li.addEventListener(
                    "mouseenter",
                    () => {

                        if (!isDesktop())
                            return;

                        clearTimeout(
                            closeTimer
                        );

                        closeAll(li);

                        setOpen(
                            li,
                            true
                        );

                    }
                );


                li.addEventListener(
                    "mouseleave",
                    () => {

                        if (!isDesktop())
                            return;

                        closeTimer =
                            setTimeout(
                                () => {

                                    setOpen(
                                        li,
                                        false
                                    );

                                },
                                150
                            );

                    }
                );

            }
        );


        /* =====================================================
           EXPLORE SEBROJ
        ===================================================== */

        function openExplore() {

            closeAll();

            setDrawer(false);

            searchPanel.classList.remove(
                "open"
            );

            explorePanel.classList.add(
                "open"
            );

            explorePanel.setAttribute(
                "aria-hidden",
                "false"
            );

            nav.classList.add(
                "explore-open"
            );

            burger.setAttribute(
                "aria-expanded",
                "true"
            );

            burger.setAttribute(
                "aria-label",
                "Close Explore Sebroj menu"
            );

            headerExploreTrigger.setAttribute(
                "aria-expanded",
                "true"
            );

            updateBodyScroll();

        }


        function closeExplore() {

            explorePanel.classList.remove(
                "open"
            );

            explorePanel.setAttribute(
                "aria-hidden",
                "true"
            );

            nav.classList.remove(
                "explore-open"
            );

            burger.setAttribute(
                "aria-expanded",
                "false"
            );

            burger.setAttribute(
                "aria-label",
                "Open menu"
            );

            headerExploreTrigger.setAttribute(
                "aria-expanded",
                "false"
            );

            updateBodyScroll();

        }


        function toggleExplore() {

            if (explorePanel.classList.contains("open")) {

                closeExplore();

            } else {

                openExplore();

            }

        }


        exploreTrigger.addEventListener(
            "click",
            e => {

                e.stopPropagation();

                toggleExplore();

            }
        );


        headerExploreTrigger.addEventListener(
            "click",
            e => {

                e.stopPropagation();

                toggleExplore();

            }
        );


        document
            .querySelectorAll(".product-explore-trigger")
            .forEach(
                link => {

                    link.addEventListener(
                        "click",
                        e => {

                            e.stopPropagation();

                            e.preventDefault();

                            openExplore();

                            document
                                .querySelector('.mega-tab[data-tab="tab-products"]')
                                .click();

                        }
                    );

                }
            );


        exploreClose.addEventListener(
            "click",
            closeExplore
        );


        /* =====================================================
           MEGA TABS
        ===================================================== */

        megaTabs.forEach(
            tab => {

                tab.addEventListener(
                    "click",
                    () => {

                        const target =
                            tab.dataset.tab;


                        megaTabs.forEach(
                            item => {

                                item.classList.remove(
                                    "active"
                                );

                            }
                        );


                        megaContents.forEach(
                            content => {

                                content.classList.remove(
                                    "active"
                                );

                            }
                        );


                        tab.classList.add(
                            "active"
                        );


                        const targetContent =
                            document.getElementById(
                                target
                            );


                        if (targetContent) {

                            targetContent.classList.add(
                                "active"
                            );

                        }

                    }
                );

            }
        );


        /* =====================================================
           INFRASTRUCTURE TABS
        ===================================================== */

        const infrastructureTabs = [
            ...document.querySelectorAll(".infrastructure-tab")
        ];

        const infrastructurePanel =
            document.getElementById("infra-panel");

        const infrastructureImage =
            document.getElementById("infraImage");

        infrastructureTabs.forEach(
            (tab, index) => {

                const activateTab = () => {

                    infrastructureTabs.forEach(
                        item => {
                            const selected = item === tab;
                            item.classList.toggle("is-active", selected);
                            item.setAttribute("aria-selected", String(selected));
                            item.tabIndex = selected ? 0 : -1;
                        }
                    );

                    infrastructurePanel.setAttribute(
                        "aria-labelledby",
                        tab.id
                    );

                    document.getElementById("infraEyebrow").textContent =
                        `${String(index + 1).padStart(2, "0")} / ${tab.dataset.title}`;
                    document.getElementById("infraTitle").textContent =
                        tab.dataset.title;
                    document.getElementById("infraDescription").textContent =
                        tab.dataset.description;
                    infrastructureImage.src = tab.dataset.image;
                    infrastructureImage.alt = tab.dataset.alt;
                    document.getElementById("infraCaption").textContent =
                        tab.dataset.caption;
                    document.getElementById("infraLink").href =
                        tab.dataset.link;

                };

                tab.addEventListener("click", activateTab);
                tab.addEventListener("keydown", event => {
                    let nextIndex = index;

                    if (event.key === "ArrowRight")
                        nextIndex = (index + 1) % infrastructureTabs.length;
                    else if (event.key === "ArrowLeft")
                        nextIndex = (index - 1 + infrastructureTabs.length) % infrastructureTabs.length;
                    else if (event.key === "Home")
                        nextIndex = 0;
                    else if (event.key === "End")
                        nextIndex = infrastructureTabs.length - 1;
                    else
                        return;

                    event.preventDefault();
                    infrastructureTabs[nextIndex].focus();
                    infrastructureTabs[nextIndex].click();
                });

            }
        );


        /* =====================================================
           SEARCH
        ===================================================== */

        function openSearch() {

            closeAll();

            setDrawer(false);

            closeExplore();

            searchPanel.classList.add(
                "open"
            );

            updateBodyScroll();


            setTimeout(
                () => {

                    siteSearch.focus();

                },
                250
            );

        }


        function closeSearch() {

            searchPanel.classList.remove(
                "open"
            );

            updateBodyScroll();

        }


        function toggleSearch(e) {

            e.stopPropagation();

            if (
                searchPanel.classList.contains(
                    "open"
                )
            ) {

                closeSearch();

            } else {

                openSearch();

            }

        }


        searchTrigger.addEventListener(
            "click",
            toggleSearch
        );


        headerSearchTrigger.addEventListener(
            "click",
            toggleSearch
        );


        searchClose.addEventListener(
            "click",
            closeSearch
        );


        /* =====================================================
           POPULAR SEARCH
        ===================================================== */

        popularSearchButtons.forEach(
            button => {

                button.addEventListener(
                    "click",
                    () => {

                        siteSearch.value =
                            button.textContent.trim();

                        renderSearchResults(
                            siteSearch.value
                        );

                        siteSearch.focus();

                    }
                );

            }
        );


        /* =====================================================
           SEARCH INPUT
        ===================================================== */

        siteSearch.addEventListener(
            "input",
            () => {

                renderSearchResults(
                    siteSearch.value
                );

            }
        );


        siteSearch.addEventListener(
            "keydown",
            e => {

                if (
                    e.key === "Enter"
                ) {

                    e.preventDefault();

                    renderSearchResults(
                        siteSearch.value
                    );

                    searchResults
                        .querySelector("a")
                        ?.focus();

                }

            }
        );


        document
            .querySelectorAll('#searchPanel .popular-links a[href^="#"]')
            .forEach(
                link => {

                    link.addEventListener(
                        "click",
                        event => {

                            const target =
                                document.querySelector(link.getAttribute("href"));

                            if (!target)
                                return;

                            event.preventDefault();

                            closeSearch();

                            requestAnimationFrame(
                                () => {

                                    target.scrollIntoView({
                                        behavior: "smooth",
                                        block: "start"
                                    });

                                }
                            );

                        }
                    );

                }
            );


        /* =====================================================
           OUTSIDE CLICK
        ===================================================== */

        document.addEventListener(
            "click",
            e => {


                /* Explore */

                if (
                    explorePanel.classList.contains(
                        "open"
                    ) &&

                    !explorePanel.contains(
                        e.target
                    ) &&

                    !exploreTrigger.contains(
                        e.target
                    ) &&

                    !headerExploreTrigger.contains(
                        e.target
                    ) &&

                    !burger.contains(
                        e.target
                    )
                ) {

                    closeExplore();

                }


                /* Search */

                if (
                    searchPanel.classList.contains(
                        "open"
                    ) &&

                    !searchPanel.contains(
                        e.target
                    ) &&

                    !searchTrigger.contains(
                        e.target
                    ) &&

                    !headerSearchTrigger.contains(
                        e.target
                    )
                ) {

                    closeSearch();

                }


            }
        );


        /* =====================================================
           ESC KEY
        ===================================================== */

        document.addEventListener(
            "keydown",
            e => {

                if (
                    e.key === "Escape"
                ) {

                    closeAll();

                    setDrawer(false);

                    closeExplore();

                    closeSearch();

                    if (imageLightbox.open)
                        imageLightbox.close();

                }

            }
        );


        /* =====================================================
           RESIZE
        ===================================================== */

        window.addEventListener(
            "resize",
            () => {

                if (isDesktop()) {

                    setDrawer(false);

                }

            }
        );


        /* =====================================================
           HERO VIDEO (OPTIONAL)
        ===================================================== */

        if (video && pauseButton) {

            video.play().catch(
                () => {

                    hero.classList.add(
                        "is-paused"
                    );

                    pauseButton.setAttribute(
                        "aria-label",
                        "Play background video"
                    );

                }
            );


            /* =====================================================
               VIDEO PAUSE / PLAY
            ===================================================== */

            pauseButton.addEventListener(
                "click",
                () => {

                    if (video.paused) {

                        video
                            .play()
                            .catch(
                                () => { }
                            );

                        hero.classList.remove(
                            "is-paused"
                        );

                        pauseButton.setAttribute(
                            "aria-label",
                            "Pause background video"
                        );

                    } else {

                        video.pause();

                        hero.classList.add(
                            "is-paused"
                        );

                        pauseButton.setAttribute(
                            "aria-label",
                            "Play background video"
                        );

                    }

                }
            );


            /* =====================================================
               VIDEO STATE
            ===================================================== */

            video.addEventListener(
                "playing",
                () => {

                    hero.classList.remove(
                        "is-paused"
                    );

                    pauseButton.setAttribute(
                        "aria-label",
                        "Pause background video"
                    );

                }
            );


            video.addEventListener(
                "pause",
                () => {

                    hero.classList.add(
                        "is-paused"
                    );

                    pauseButton.setAttribute(
                        "aria-label",
                        "Play background video"
                    );

                }
            );

        }


        /* =====================================================
           HERO SLIDER
        ===================================================== */

        (() => {
            const slider = document.getElementById("hero");
            if (!slider || !slider.classList.contains("hero--slider")) return;

            const slides = [...slider.querySelectorAll(".hero__slide")];
            const dots = [...slider.querySelectorAll(".hero__dot")];
            const prevBtn = document.getElementById("heroPrev");
            const nextBtn = document.getElementById("heroNext");
            if (!slides.length) return;

            const DURATION = 2800;
            let current = 0;
            let timer = null;

            const clearTimer = () => {
                if (timer) {
                    clearTimeout(timer);
                    timer = null;
                }
            };

            const restartProgressBar = (dot) => {
                if (!dot) return;
                const fill = dot.querySelector(".hero__dot-fill");
                if (!fill) return;
                fill.style.animation = "none";
                void fill.offsetWidth;
                fill.style.animation = "";
            };

            const scheduleNext = () => {
                clearTimer();
                timer = setTimeout(() => goTo((current + 1) % slides.length), DURATION);
            };

            const goTo = (index) => {
                current = (index + slides.length) % slides.length;
                slides.forEach((slide, i) => {
                    const active = i === current;
                    slide.classList.toggle("is-active", active);
                    slide.setAttribute("aria-hidden", String(!active));
                });
                dots.forEach((dot, i) => {
                    const active = i === current;
                    dot.classList.toggle("is-active", active);
                    dot.setAttribute("aria-selected", String(active));
                    if (active) restartProgressBar(dot);
                });
                scheduleNext();
            };

            dots.forEach((dot, i) => {
                dot.addEventListener("click", () => goTo(i));
            });

            if (prevBtn) {
                prevBtn.addEventListener("click", () => goTo(current - 1));
            }
            if (nextBtn) {
                nextBtn.addEventListener("click", () => goTo(current + 1));
            }

            // Touch swipe support
            let touchStartX = null;
            slider.addEventListener("touchstart", (e) => {
                touchStartX = e.touches[0].clientX;
            }, { passive: true });
            slider.addEventListener("touchend", (e) => {
                if (touchStartX === null) return;
                const dx = e.changedTouches[0].clientX - touchStartX;
                touchStartX = null;
                if (Math.abs(dx) > 45) {
                    goTo(dx < 0 ? current + 1 : current - 1);
                }
            }, { passive: true });

            // Keyboard navigation
            slider.setAttribute("tabindex", "0");
            slider.addEventListener("keydown", (e) => {
                if (e.key === "ArrowRight") goTo(current + 1);
                if (e.key === "ArrowLeft") goTo(current - 1);
            });

            goTo(0);
        })();

        /* =====================================================
           SECTION HEADING REVEALS
        ===================================================== */

        if (
            "IntersectionObserver" in window &&
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {

            const observeSectionHeadings = () => {

                if (document.hidden)
                    return;

                const sectionHeadings = [
                    ...document.querySelectorAll(
                        "body > section h1, body > section h2"
                    )
                ].filter(
                    heading => !heading.closest(".product-card, .company-values, .hero__slide")
                );

                const revealBlockSelector = [
                    "body > section .about-section__copy",
                    "body > section .about-section__visual",
                    "body > section .section-heading > div",
                    "body > section .section-heading > p",
                    "body > section .strengths-section__intro > div",
                    "body > section .strengths-section__summary",
                    "body > section .infrastructure-tab",
                    "body > section .infrastructure-panel__copy",
                    "body > section .infrastructure-panel__visual",
                    "body > section .stories-heading",
                    "body > section .stories-card",
                    "body > section .certifications-heading > div",
                    "body > section .certificate-item",
                    "body > section .vision-panel",
                    "body > section .proof-section__main",
                    "body > section .proof-section__facts > div"
                ].join(", ");

                const revealBlocks = [
                    ...document.querySelectorAll(revealBlockSelector)
                ].filter(
                    block => !block.closest(".product-card")
                );

                sectionHeadings.forEach(
                    heading => {

                        if (heading.dataset.charactersSplit)
                            return;

                        heading.setAttribute(
                            "aria-label",
                            heading.innerText.replace(/\s+/g, " ").trim()
                        );

                        const textWalker = document.createTreeWalker(
                            heading,
                            NodeFilter.SHOW_TEXT
                        );

                        const textNodes = [];
                        while (textWalker.nextNode())
                            textNodes.push(textWalker.currentNode);

                        let characterIndex = 0;

                        const createCharacterSpan = character => {
                            const characterSpan = document.createElement("span");
                            characterSpan.className = "reveal-char";
                            characterSpan.style.setProperty(
                                "--char-index",
                                characterIndex++
                            );
                            characterSpan.textContent = character;
                            return characterSpan;
                        };

                        textNodes.forEach(
                            textNode => {

                                const tokens = textNode.textContent.match(/\s+|[^\s]+/g) || [];
                                const fragment = document.createDocumentFragment();

                                tokens.forEach(
                                    token => {

                                        if (/^\s+$/.test(token)) {
                                            fragment.append(
                                                document.createTextNode(token)
                                            );
                                            return;
                                        }

                                        token.split(/(-)/).forEach(
                                            wordPart => {

                                                if (!wordPart)
                                                    return;

                                                if (wordPart === "-") {
                                                    fragment.append(
                                                        createCharacterSpan(wordPart)
                                                    );
                                                    return;
                                                }

                                                const word = document.createElement("span");
                                                word.className = "reveal-word";
                                                word.setAttribute("aria-hidden", "true");

                                                Array.from(wordPart).forEach(
                                                    character => word.append(
                                                        createCharacterSpan(character)
                                                    )
                                                );

                                                fragment.append(word);

                                            }
                                        );

                                    }
                                );

                                textNode.replaceWith(fragment);

                            }
                        );

                        heading.dataset.charactersSplit = "true";

                    }
                );

                const headingObserver = new IntersectionObserver(
                    entries => {

                        entries.forEach(
                            entry => {

                                if (!entry.isIntersecting)
                                    return;

                                entry.target.classList.add("is-visible");
                                headingObserver.unobserve(entry.target);

                            }
                        );

                    },
                    {
                        threshold: 0.16,
                        rootMargin: "0px 0px -8% 0px"
                    }
                );

                sectionHeadings.forEach(
                    heading => heading.classList.add("scroll-reveal")
                );

                revealBlocks.forEach(
                    block => {

                        block.classList.add("scroll-block");

                        const siblings = [
                            ...block.parentElement.children
                        ].filter(
                            sibling => sibling.matches(revealBlockSelector)
                        );

                        block.style.setProperty(
                            "--reveal-delay",
                            `${Math.min(siblings.indexOf(block), 4) * 90}ms`
                        );

                        if (block.matches(
                            ".about-section__copy, .strengths-section__intro > div, .section-heading > div, .infrastructure-panel__copy, .vision-panel:first-child"
                        ))
                            block.classList.add("scroll-block--from-left");
                        else if (block.matches(
                            ".about-section__visual, .section-heading > p, .infrastructure-panel__visual, .stories-card:nth-child(even), .certificate-item:nth-child(even), .vision-panel--mission"
                        ))
                            block.classList.add("scroll-block--from-right");

                    }
                );

                [...sectionHeadings, ...revealBlocks].forEach(
                    target => headingObserver.observe(target)
                );

            };

            observeSectionHeadings();
            document.addEventListener(
                "visibilitychange",
                () => {
                    if (!document.hidden)
                        observeSectionHeadings();
                },
                { once: true }
            );

        }


    /* =====================================================
   FAQ SECTION 
===================================================== */

(() => {
    const IN_PAGES = window.location.pathname.replace(/\\/g, "/").includes("/pages/");
    const PAGE_BASE = IN_PAGES ? "" : "pages/";

    const data = [
        { c: "Products", q: "What cranes and lifting equipment does Sebroj Tech manufacture?", l: ["Explore products", `${PAGE_BASE}products.html`], a: "Sebroj Tech Cranes manufactures overhead EOT cranes (single girder and double girder), industrial electric wire rope hoists, pillar-mounted jib cranes, underslung crane systems, and precision crane wheels, drums, and spare assemblies." },
        { c: "Customization", q: "Can you design EOT cranes for our factory span and capacity?", l: ["View capabilities", `${PAGE_BASE}infrastructure.html`], a: "Yes. Every crane is engineered around your facility layout — covering lifting capacity, bay span, lifting height, duty class, speed control, and runway rail requirements. Share your building drawings or load specs to get started." },
        { c: "Engineering", q: "Which design standards are followed during manufacturing?", l: ["Quality & standards", `${PAGE_BASE}quality.html`], a: "Industrial overhead cranes are fabricated and inspected following widely recognized crane engineering guidelines including IS 3177 and IS 807, focusing on structural strength, safety margins, and smooth load handling." },
        { c: "Testing", q: "How are cranes tested before delivery and commissioning?", l: ["See our infrastructure", `${PAGE_BASE}infrastructure.html`], a: "Components undergo dimensional inspection, weld quality checks, and assembly verification, followed by functional testing and load verification during commissioning at your site." },
        { c: "Location", q: "Where is Sebroj Tech Cranes located?", l: ["Open contact & map", `${PAGE_BASE}contact.html#location`], a: "Our registered facility is at Plot No. 4, Nagar Chowk, Sohna Road, Ballabgarh, Faridabad, Haryana 121004, India — strategically positioned inside the Faridabad industrial belt." },
        { c: "Registration", q: "Is Sebroj Tech Cranes a registered private limited company?", l: ["Company details", `${PAGE_BASE}quality.html`], a: "Yes. Sebrojtech Cranes Private Limited is an active registered manufacturer in Haryana (CIN: U29100HR2025PTC134825, GSTIN: 06ABQCS9112D1Z9)." },
        { c: "Enquiry", q: "How can I request a crane quotation?", l: ["Open enquiry form", `${PAGE_BASE}contact.html#enquiry`], a: `Use our <a href="${PAGE_BASE}contact.html#enquiry">enquiry form</a>, call <a href="tel:+918047671012">+91 80476 71012</a>, or visit us at Ballabgarh, Faridabad with your required capacity (tonnes), span (meters), lift height, and indoor/outdoor application details.` }
    ];

    const $ = id => document.getElementById(id);
    const faq = document.getElementById("faq"), tabsEl = $("pfaq-tabs"), card = $("pfaq-card");
    if (!faq || !tabsEl || !card) return;
    const pad = n => String(n).padStart(2, "0");
    let cur = -1, busy = false, playing = true;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tabs = data.map((d, i) => {
        const b = document.createElement("button");
        b.className = "pfaq__tab"; b.type = "button"; b.role = "tab";
        b.id = "pfaq-t" + i; b.style.setProperty("--i", i);
        b.setAttribute("aria-selected", "false");
        b.setAttribute("aria-controls", "pfaq-card");
        b.tabIndex = -1;
        b.innerHTML = `<small>${pad(i + 1)}</small><span>${d.q}</span><i aria-hidden="true"></i><em class="pfaq__tp"></em>`;
        b.addEventListener("click", () => go(i, i > cur ? 1 : -1));
        b.addEventListener("keydown", e => {
            const k = e.key;
            if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(k)) return;
            e.preventDefault();
            const n = (i + (k === "ArrowDown" || k === "ArrowRight" ? 1 : -1) + data.length) % data.length;
            go(n, n > i ? 1 : -1); tabs[n].focus();
        });
        tabsEl.append(b);
        return b;
    });

    const paint = i => {
        const d = data[i];
        $("pfaq-cat").textContent = d.c;
        $("pfaq-count").textContent = `${pad(i + 1)} / ${pad(data.length)}`;
        $("pfaq-qh").textContent = d.q;
        $("pfaq-qa").innerHTML = d.a;
        $("pfaq-wm").textContent = pad(i + 1);
        const rel = $("pfaq-rel");
        rel.hidden = !d.l;
        if (d.l) { $("pfaq-relt").textContent = d.l[0]; rel.href = d.l[1]; }
        if (tabsEl.scrollWidth > tabsEl.clientWidth) tabsEl.scrollTo({ left: tabs[i].offsetLeft - 20, behavior: "smooth" });
        $("pfaq-bar").style.transform = `scaleX(${(i + 1) / data.length})`;
        card.setAttribute("aria-labelledby", "pfaq-t" + i);
        tabs.forEach((t, n) => { t.setAttribute("aria-selected", String(n === i)); t.tabIndex = n === i ? 0 : -1; });
    };

    const play = () => {
        card.classList.remove("is-in");
        void card.offsetWidth;
        card.classList.add("is-in");
    };

    function restart() {
        card.classList.remove("is-auto");
        if (!playing || reduce || !faq.classList.contains("is-seen")) return;
        void card.offsetWidth;
        card.classList.add("is-auto");
    }

    function go(i, dir = 1) {
        if (busy || i === cur) return;
        card.style.setProperty("--d", dir);
        if (cur === -1) { cur = i; paint(i); play(); return; }
        busy = true;
        card.classList.remove("is-in", "is-auto");
        card.classList.add("is-out");
        setTimeout(() => {
            cur = i; paint(i);
            card.classList.remove("is-out");
            play();
            busy = false;
            restart();
        }, 230);
    }

    $("pfaq-prev").addEventListener("click", () => go((cur - 1 + data.length) % data.length, -1));
    $("pfaq-next").addEventListener("click", () => go((cur + 1) % data.length, 1));


    card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });

    let sx = null;
    card.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
    card.addEventListener("touchend", e => {
        if (sx === null) return;
        const dx = e.changedTouches[0].clientX - sx;
        sx = null;
        if (Math.abs(dx) > 50) (dx < 0 ? $("pfaq-next") : $("pfaq-prev")).click();
    });

    card.tabIndex = 0;
    card.addEventListener("keydown", e => {
        if (e.key === "ArrowRight") $("pfaq-next").click();
        if (e.key === "ArrowLeft") $("pfaq-prev").click();
    });

    // autoplay: ring finishes -> next question
    card.addEventListener("animationend", e => {
        if (e.animationName === "pfaq-tick") $("pfaq-next").click();
    });

    // pause / resume (accessibility control)
    $("pfaq-pp").addEventListener("click", () => {
        playing = !playing;
        card.classList.toggle("is-paused", !playing);
        $("pfaq-pp").setAttribute("aria-label", playing ? "Pause auto-play" : "Resume auto-play");
        playing ? restart() : card.classList.remove("is-auto");
    });

    // hold while mouse is over card, keyboard focus is inside, or tab is hidden
    const hold = on => card.classList.toggle("is-hold", on);
    card.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") hold(true); });
    card.addEventListener("pointerleave", () => hold(false));
    card.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) hold(true); });
    card.addEventListener("focusout", () => hold(false));
    document.addEventListener("visibilitychange", () => hold(document.hidden));

    go(0);

    // Ensure FAQ is immediately seen on hash jump or mobile
    const show = () => { faq.classList.add("is-seen"); setTimeout(restart, 1200); };
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(es => {
            if (es.some(e => e.isIntersecting)) { show(); io.disconnect(); }
        }, { threshold: 0.02 });
        io.observe(faq);
        setTimeout(() => { if (!faq.classList.contains("is-seen")) show(); }, 900);
    } else show();
})();

/* =====================================================
   PRODUCTS PAGE CATEGORY FILTER
===================================================== */

(() => {
    const buttons = [...document.querySelectorAll(".prod-filter-btn")];
    const items = [...document.querySelectorAll(".prod-item[data-category]")];
    const countEl = document.getElementById("prodFilterCount");
    if (!buttons.length || !items.length) return;

    const total = items.length;

    const applyFilter = (filter) => {
        let visible = 0;
        items.forEach(item => {
            const match = filter === "all" || item.dataset.category === filter;
            item.classList.toggle("is-hidden", !match);
            if (match) visible++;
        });
        buttons.forEach(btn => {
            const active = btn.dataset.filter === filter;
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-selected", String(active));
        });
        if (countEl) {
            countEl.textContent = `Showing ${visible} of ${total} products`;
        }
    };

    buttons.forEach(btn => {
        btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
    });
})();

/* =====================================================
   GALLERY PAGE CATEGORY FILTER
===================================================== */

(() => {
    const buttons = [...document.querySelectorAll(".gal-filter-btn")];
    const items = [...document.querySelectorAll(".gal-card[data-gal-category]")];
    const countEl = document.getElementById("galFilterCount");
    if (!buttons.length || !items.length) return;

    const total = items.length;

    const applyFilter = (filter) => {
        let visible = 0;
        items.forEach(item => {
            const match = filter === "all" || item.dataset.galCategory === filter;
            item.classList.toggle("is-hidden", !match);
            if (match) visible++;
        });
        buttons.forEach(btn => {
            const active = btn.dataset.galFilter === filter;
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-selected", String(active));
        });
        if (countEl) {
            countEl.textContent = `Showing ${visible} of ${total} photos`;
        }
    };

    buttons.forEach(btn => {
        btn.addEventListener("click", () => applyFilter(btn.dataset.galFilter));
    });
})();

/* =====================================================
   CENTRAL CONTACT CONFIG (Update real numbers here!)
===================================================== */

const SEBROJ_CONTACT = {
    phoneDisplay: "+91 98765 43210",
    phoneTel: "+919876543210",
    whatsappNumber: "919876543210"
};

/* =====================================================
   CONTACT ENQUIRY FORM -> PRE-FILLED WHATSAPP LEAD
===================================================== */

(() => {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("contactStatus");
    if (!form || !status) return;

    const escapeHtml = (str) =>
        String(str).replace(/[&<>"']/g, ch => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[ch]);

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = form.name.value.trim();
        const company = form.company ? form.company.value.trim() : "";
        const phone = form.phone.value.trim();
        const email = form.email ? form.email.value.trim() : "";
        const message = form.message.value.trim();
        const product = form.product.value;
        const spec = form.spec.value.trim();

        if (!name || !phone || !message) {
            status.hidden = false;
            status.innerHTML =
                "<strong>Please complete required fields</strong>Enter your name, phone number and project details so our team can assist you properly.";
            return;
        }

        const lines = [
            "*New Crane Enquiry — Sebroj Tech Cranes*",
            `Name: ${name}`,
            company ? `Company: ${company}` : "",
            `Phone: ${phone}`,
            email ? `Email: ${email}` : "",
            `Equipment: ${product}`,
            spec ? `Capacity & Span: ${spec}` : "",
            `Details: ${message}`
        ].filter(Boolean);

        const waUrl = `https://wa.me/${SEBROJ_CONTACT.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;

        status.hidden = false;
        status.innerHTML =
            `<strong>Enquiry ready for ${escapeHtml(name)}!</strong>` +
            `Your details for <b>${escapeHtml(product)}</b> are formatted for WhatsApp. ` +
            `<a href="${waUrl}" target="_blank" rel="noopener noreferrer">Send on WhatsApp &#8594;</a> &nbsp;|&nbsp; ` +
            `Or call <a href="tel:${SEBROJ_CONTACT.phoneTel}">${escapeHtml(SEBROJ_CONTACT.phoneDisplay)}</a>.`;

        window.open(waUrl, "_blank", "noopener,noreferrer");
        form.reset();
    });
})();

/* =====================================================
   FLOATING WHATSAPP, CALL & BACK-TO-TOP BUTTONS
===================================================== */

(() => {
    const WA_MESSAGE = encodeURIComponent(
        "Hello Sebroj Tech Cranes, I would like to enquire about an EOT crane / hoist."
    );

    const mountDock = () => {
        if (!document.getElementById("fabDock")) {
            const dock = document.createElement("div");
            dock.className = "fab-dock";
            dock.id = "fabDock";
            dock.setAttribute("aria-label", "Quick contact and navigation");

            dock.innerHTML = `
                <a class="fab-btn fab-btn--wa"
                   href="https://wa.me/${SEBROJ_CONTACT.whatsappNumber}?text=${WA_MESSAGE}"
                   target="_blank"
                   rel="noopener noreferrer"
                   data-label="WhatsApp"
                   aria-label="Chat on WhatsApp">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.21 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29z"/>
                    </svg>
                </a>
                <a class="fab-btn fab-btn--call"
                   href="tel:${SEBROJ_CONTACT.phoneTel}"
                   data-label="Call Now"
                   aria-label="Call Sebroj Tech Cranes">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.77.66 2.61a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.84.32 1.71.54 2.61.66A2 2 0 0 1 22 16.92z"/>
                    </svg>
                </a>
                <button class="fab-btn fab-btn--top"
                        id="scrollTopBtn"
                        type="button"
                        data-label="Back to Top"
                        aria-label="Scroll back to top">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 19V5"/>
                        <path d="M6 11l6-6 6 6"/>
                    </svg>
                </button>
            `;

            document.body.appendChild(dock);
        }

        const topBtn = document.getElementById("scrollTopBtn");
        if (!topBtn || topBtn.dataset.bound === "true") return;
        topBtn.dataset.bound = "true";

        const toggleTop = () => {
            topBtn.classList.toggle("is-visible", window.scrollY > 260);
        };

        toggleTop();
        window.addEventListener("scroll", toggleTop, { passive: true });
        topBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountDock, { once: true });
    } else {
        mountDock();
    }
})();

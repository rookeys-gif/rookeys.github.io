
// ==========================================
// THE NATURAL WORLD
// Field Journal
// ==========================================

const journalEntries = [

    {
        id: "noticing",
        category: "essays",
        categoryName: "Personal Essays",
        title: "On the Practice of Noticing",

        excerpt:
            "A reflection on slowing down, observing closely " +
            "and discovering the extraordinary within the " +
            "seemingly ordinary.",

        image: "homepage/featured.jpg",

        alt: "Southern live oaks draped in Spanish moss",

        credit: "Z3lvs / Wikimedia Commons",

        body: `
            <p>
                There is a quiet distinction between looking
                at the natural world and truly observing it.
                The former is often momentary; the latter
                requires a willingness to remain curious.
            </p>

            <p>
                A fern unfurling beneath the shade of a woodland
                canopy, the movement of water through a tidal
                creek, the stillness of a bird awaiting its
                next movement. These details invite a closer
                engagement with the world around us.
            </p>

            <blockquote>
                Perhaps observation begins not with the
                extraordinary, but with the willingness
                to notice the ordinary.
            </blockquote>

            <h2>The art of attention</h2>

            <p>
                Observation can be both a creative practice
                and a foundation for scientific inquiry.
                It encourages questions about the forms,
                relationships and processes that shape
                the living world.
            </p>

            <p>
                Through photography, illustration and writing,
                the practice of noticing offers a different
                way of engaging with the places we inhabit.
            </p>
        `
    },


    {
        id: "tidal-creeks",
        category: "field",
        categoryName: "Field Observations",
        title: "A Morning Among the Tidal Creeks",

        excerpt:
            "A proposed field observation exploring the " +
            "rhythms and quiet details of coastal wetlands.",

        image: "habitats/cover.jpg",

        alt: "A coastal Georgia salt marsh",

        credit: "U.S. Fish & Wildlife Service",

        body: `
            <h2>A future field observation</h2>

            <p>
                This entry is reserved for an original
                account of time spent exploring a coastal
                wetland or tidal creek.
            </p>

            <p>
                Future observations may include changing
                tides, wildlife activity, vegetation,
                weather conditions and personal reflections.
            </p>
        `
    },


    {
        id: "ferns",
        category: "history",
        categoryName: "Natural History",
        title: "The Quiet Complexity of Ferns",

        excerpt:
            "An exploration of botanical form, structure " +
            "and the often overlooked world of ferns.",

        image: "flora/cover.jpg",

        alt: "A close-up of green fern foliage",

        credit: "Joselodos / Wikimedia Commons",

        body: `
            <h2>A future natural history study</h2>

            <p>
                This entry is reserved for an exploration
                of fern morphology, reproduction, habitat
                and ecological significance.
            </p>

            <p>
                Original photographs, illustrations and
                researched observations may accompany
                the completed article.
            </p>
        `
    },


    {
        id: "land-and-water",
        category: "ecology",
        categoryName: "Ecology & Conservation",
        title: "Where Land Meets Water",

        excerpt:
            "Considering the ecological relationships " +
            "that connect terrestrial and aquatic habitats.",

        image: "fauna/cover.jpg",

        alt: "A white great egret in a wetland",

        credit: "National Park Service",

        body: `
            <h2>A future ecological exploration</h2>

            <p>
                This entry is reserved for an examination
                of the relationships between wildlife,
                coastal environments and the processes
                that sustain wetland ecosystems.
            </p>

            <p>
                The completed article may incorporate
                scientific literature, original photography
                and conservation perspectives.
            </p>
        `
    },


    {
        id: "illustration",
        category: "creative",
        categoryName: "Creative Studies",
        title: "Learning to See Through Illustration",

        excerpt:
            "Exploring illustration as a means of observing " +
            "and understanding the natural world.",

        image: "illustrations/cover.jpg",

        alt: "Historical botanical drawings of ferns",

        credit: "Crownfield / Cooper Hewitt",

        body: `
            <h2>A future creative study</h2>

            <p>
                This entry is reserved for reflections
                on the process of drawing natural subjects
                and developing observational skills.
            </p>

            <p>
                Future material may include sketches,
                botanical studies, artistic techniques
                and reflections on the relationship
                between art and scientific observation.
            </p>
        `
    }

];


// ==========================================
// JOURNAL LANDING PAGE
// ==========================================

const journalGrid =
    document.getElementById("journal-grid");

const filterButtons =
    document.querySelectorAll(".journal-filter");


function renderJournal(filter = "all") {

    if (!journalGrid) return;

    const entries = journalEntries.filter(entry =>

        filter === "all"
        || entry.category === filter

    );


    journalGrid.innerHTML = entries.map(entry => `

        <article class="journal-card">

            <a class="journal-card-image"
               href="entries/example.html?entry=${entry.id}">

                <img src="../assets/images/${entry.image}"
                     alt="${entry.alt}"
                     loading="lazy">

            </a>

            <span class="image-credit">
                Reference image — ${entry.credit}
            </span>

            <p class="entry-meta">
                ${entry.categoryName} / Sample Entry
            </p>

            <h3>

                <a href="entries/example.html?entry=${entry.id}">

                    ${entry.title}

                </a>

            </h3>

            <p>${entry.excerpt}</p>

            <a class="text-link"
               href="entries/example.html?entry=${entry.id}">

                Read the entry

            </a>

        </article>

    `).join("");

}


if (journalGrid) {

    renderJournal();


    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(item => {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });


            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");

            renderJournal(button.dataset.filter);

        });

    });

}


// ==========================================
// INDIVIDUAL ARTICLE PAGE
// ==========================================

const articleContainer =
    document.getElementById("journal-article");


if (articleContainer) {

    const parameters =
        new URLSearchParams(window.location.search);

    const entryId = parameters.get("entry") || "noticing";

    const entry = journalEntries.find(
        item => item.id === entryId
    );


    if (!entry) {

        articleContainer.innerHTML = `

            <section class="reading-content">

                <h1>Entry not found</h1>

                <p>
                    This journal entry is not available.
                </p>

            </section>

        `;

    } else {

        document.title =
            entry.title + " | The Natural World";


        articleContainer.innerHTML = `

            <header class="article-header">

                <p class="entry-meta">
                    ${entry.categoryName} / Sample Entry
                </p>

                <h1>${entry.title}</h1>

                <p class="article-deck">
                    ${entry.excerpt}
                </p>

            </header>


            <figure class="article-hero">

                <img src="../../assets/images/${entry.image}"
                     alt="${entry.alt}">

                <figcaption>
                    Reference image — ${entry.credit}
                </figcaption>

            </figure>


            <div class="article-body">

                <aside class="preview-notice">

                    This is demonstration content created
                    for the development of the journal.
                    It does not represent an original
                    personal field observation or essay.

                </aside>


                ${entry.body}


                <img class="article-endmark"
                     src="../../assets/images/branding/fern.svg"
                     alt="">

            </div>

        `;

    }

}

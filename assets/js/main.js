
// ==========================================
// THE NATURAL WORLD
// Collection archive and image viewing
// ==========================================

const collections = {

    fauna: {
        volume: "I",
        title: "Fauna",
        subtitle: "Studies of life and behavior.",
        description:
            "An exploration of wildlife, its quiet movements, " +
            "intricate behaviors and relationships with the " +
            "environments it inhabits.",

        images: [
            {
                number: "I.01",
                title: "Great Egret",
                scientificName: "Ardea alba",
                image: "../assets/images/fauna/cover.jpg",
                alt: "A white great egret in a marsh",
                description: "An example of wildlife documentation.",
                credit: "Reference image — National Park Service"
            }
        ]
    },


    flora: {
        volume: "II",
        title: "Flora",
        subtitle: "Botanical observations.",
        description:
            "A collection of botanical details, natural forms " +
            "and the often overlooked complexity of plant life.",

        images: [
            {
                number: "II.01",
                title: "Fern Foliage",
                scientificName: "",
                image: "../assets/images/flora/cover.jpg",
                alt: "A close-up of green fern foliage",
                description:
                    "An example of botanical form and texture.",
                credit:
                    "Reference image — Joselodos / Wikimedia Commons"
            }
        ]
    },


    habitats: {
        volume: "III",
        title: "Habitats",
        subtitle: "Landscapes and ecosystems.",
        description:
            "An exploration of the places that sustain life, " +
            "from quiet woodlands to tidal landscapes and " +
            "the ecological spaces between.",

        images: [
            {
                number: "III.01",
                title: "Coastal Salt Marsh",
                scientificName: "",
                image: "../assets/images/habitats/cover.jpg",
                alt: "A coastal Georgia salt marsh",
                description:
                    "An example of coastal ecosystem documentation.",
                credit:
                    "Reference image — U.S. Fish & Wildlife Service"
            }
        ]
    },


    illustrations: {
        volume: "IV",
        title: "Illustrations",
        subtitle: "Studies in form and detail.",
        description:
            "A space for observational drawings, botanical " +
            "studies and creative interpretations of " +
            "the natural world.",

        images: [
            {
                number: "IV.01",
                title: "Studies of Ferns",
                scientificName: "",
                image:
                    "../assets/images/illustrations/cover.jpg",
                alt: "Historical botanical drawings of fern fronds",
                description:
                    "A historical example of botanical illustration.",
                credit:
                    "Reference image — Crownfield / Cooper Hewitt"
            }
        ]
    }

};


// ==========================================
// BUILD COLLECTION PAGES
// ==========================================

const collectionKey = document.body.dataset.collection;
const gallery = document.getElementById("gallery-content");

if (gallery && collections[collectionKey]) {

    const collection = collections[collectionKey];

    const plates = collection.images.map((item, index) => `

        <figure class="archive-plate ${index === 0 ? "featured" : ""}">

            <button class="plate-image"
                    type="button"
                    aria-label="Enlarge ${item.title}"
                    data-image="${item.image}"
                    data-caption="${item.title} — ${item.credit}">

                <img src="${item.image}"
                     alt="${item.alt}"
                     loading="${index === 0 ? "eager" : "lazy"}">

            </button>


            <figcaption class="plate-caption">

                <span class="plate-number">
                    Plate ${item.number}
                </span>

                <h2>${item.title}</h2>

                ${item.scientificName ? `
                    <span class="scientific-name">
                        ${item.scientificName}
                    </span>
                ` : ""}

                <p>${item.description}</p>

                <span class="image-credit">
                    ${item.credit}
                </span>

            </figcaption>

        </figure>

    `).join("");


    gallery.innerHTML = `

        <section class="gallery-introduction">

            <p class="eyebrow">
                The Collections / Vol. ${collection.volume}
            </p>

            <h1>${collection.title}</h1>

            <p class="gallery-subtitle">
                ${collection.subtitle}
            </p>

            <p>${collection.description}</p>

        </section>


        <section class="archive-section">

            <div class="section-heading">

                <p class="section-label">The Archive</p>

                <p class="eyebrow">
                    Vol. ${collection.volume}
                </p>

            </div>

            <p class="preview-notice">
                This collection is in development.
                The following image is a temporary reference,
                not original portfolio work.
            </p>

            <div class="archive-grid">
                ${plates}
            </div>

            <p class="archive-note">
                Further observations forthcoming.
            </p>

        </section>


        <nav class="return-navigation"
             aria-label="Return navigation">

            <a class="text-link"
               href="../index.html#collections">

                &larr; Return to the collections

            </a>

        </nav>

    `;

}


// ==========================================
// IMAGE LIGHTBOX
// ==========================================

const imageButtons = document.querySelectorAll(".plate-image");

if (imageButtons.length > 0) {

    const lightbox = document.createElement("dialog");

    lightbox.className = "lightbox";
    lightbox.setAttribute("aria-label", "Enlarged image");

    lightbox.innerHTML = `

        <button class="lightbox-close" type="button">
            Close &times;
        </button>

        <figure>
            <img class="lightbox-image" alt="">
            <figcaption class="lightbox-caption"></figcaption>
        </figure>

    `;

    document.body.appendChild(lightbox);

    const enlargedImage =
        lightbox.querySelector(".lightbox-image");

    const enlargedCaption =
        lightbox.querySelector(".lightbox-caption");

    const closeButton =
        lightbox.querySelector(".lightbox-close");

    let previousFocus = null;


    imageButtons.forEach(button => {

        button.addEventListener("click", () => {

            previousFocus = button;

            enlargedImage.src = button.dataset.image;
            enlargedImage.alt =
                button.querySelector("img").alt;

            enlargedCaption.textContent =
                button.dataset.caption;

            lightbox.showModal();

            document.body.style.overflow = "hidden";

            closeButton.focus();

        });

    });


    closeButton.addEventListener("click", () => {
        lightbox.close();
    });


    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            lightbox.close();
        }

    });


    lightbox.addEventListener("close", () => {

        document.body.style.overflow = "";

        if (previousFocus) {
            previousFocus.focus();
        }

    });

}

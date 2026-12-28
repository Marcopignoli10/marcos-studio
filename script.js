const allEntries = document.querySelectorAll(".entry");



const watcher = new IntersectionObserver(function (watchedItems)
{
    watchedItems.forEach(function (item)
    {

        if (item.isIntersecting)
            
            {
                item.target.classList.add("visible");
            }
    });
});



    allEntries.forEach(function (entry)
{
                watcher.observe(entry);


});


const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");

function openMenu()
{
    menu.classList.add("open");
        burger.classList.add("open");
            burger.setAttribute("aria-expanded", "true");

}

    function closeMenu()    {
        menu.classList.remove("open");
            burger.classList.remove("open");
                burger.setAttribute("aria-expanded", "false");

    }


    burger.addEventListener("click", function ()
{
    if (menu.classList.contains("open"))
    {
            closeMenu();

    }
            else {
            openMenu();
            }
});

        document.addEventListener("keydown", function (event) 
    {
            if (event.key === "Escape")
            {
                    closeMenu();

            }
    });

//
        menu.querySelectorAll("a").forEach(function (link)
        {
                link.addEventListener("click", closeMenu);

        });

    const timeline = document.querySelector(".timeline");    //a counter and progress line but test out more ideas

        if (timeline)
        {
            const evoCounter = document.createElement("p");
                evoCounter.className = "counter evo-only";
            document.body.appendChild(evoCounter);

            const evoProgress = document.createElement("div");
                evoProgress.className = "progress evo-only";
            document.body.appendChild(evoProgress);

                function updateEvolution()
                {
                    const middle = timeline.scrollLeft + timeline.clientWidth / 2;   //indication ie closest to the middle of the screen
                        let current = 0;
                            let smallestGap = Infinity;

                        
                    allEntries.forEach(function (entry, i)
                {
                            const entryMiddle = entry.offsetLeft + entry.clientWidth / 2;

                            const gap = Math.abs(entryMiddle - middle);

                                if (gap < smallestGap)
                                {
                                    smallestGap = gap;

                                    current = i;
                                }
                });

                    evoCounter.textContent = (current + 1) + " / " + allEntries.length;
                    allEntries.forEach(function (entry, i)
                {
                    entry.classList.toggle("active-year", i === current);
                })

                                    const maxScroll = timeline.scrollWidth - timeline.clientWidth;   //timeline progress

                                    if (maxScroll > 0)

                                    {
                                            evoProgress.style.width = (timeline.scrollLeft / maxScroll) * 100 + "%";
                                    }
                }

                timeline.addEventListener("scroll", updateEvolution);
                updateEvolution();
        }
    

        document.querySelectorAll("a").forEach(function (link)   //since link is picked, the page will fade out first then on to the next page
    
    {
                link.addEventListener("click", function (event)
            
            {
                        const address = link.getAttribute("href");

                            if (address && address.endsWith(".html"))

                                    {
                                        event.preventDefault();    //stop the jump asap

                                            document.body.classList.add("leaving");

                                        setTimeout(function ()
                                    {

                                        window.location.href = address;
                                    }, 400);

                                    }


            });
    });



            window.addEventListener("pageshow", function ()
            {
                document.body.classList.remove("leaving");
            });
    
        


                    
const ring = document.querySelector(".ring");

if (ring)
{
    const ringPictures = ring.querySelectorAll("img");

   
    const ringLabel = document.createElement("p");
    ringLabel.className = "ring-label";
    ring.appendChild(ringLabel);

  const ringViewer = document.createElement("div");
    ringViewer.className = "viewer";
    ringViewer.innerHTML = '<button class="viewer-close" aria-label="Close">X</button><img class="viewer-image" src="" alt=""><p class="viewer-info"></p>';
    document.body.appendChild(ringViewer);

    const ringViewerImage = ringViewer.querySelector(".viewer-image");
    const ringViewerInfo = ringViewer.querySelector(".viewer-info");
    const ringViewerClose = ringViewer.querySelector(".viewer-close");

    function closeRingViewer()
    {
        ringViewer.classList.remove("open");
    }

    ringViewerClose.addEventListener("click", closeRingViewer);

    document.addEventListener("keydown", function (event)
    {
        if (event.key === "Escape")
        {
            closeRingViewer();
        }
    });

    function resumeRing()
    {
        ring.classList.remove("paused");
        ringLabel.classList.remove("show");

        ringPictures.forEach(function (picture)
        {
            picture.classList.remove("picked");
        });
    }

    ringPictures.forEach(function (picture)
    {
       
        picture.addEventListener("mouseenter", function ()
        {
            ringLabel.textContent = picture.alt;
            ringLabel.classList.add("show");
        });

        picture.addEventListener("mouseleave", function ()
        {
            ringLabel.classList.remove("show");
        });


        picture.addEventListener("click", function (event)
        {
            event.stopPropagation();   // so this tap doesn't count as a tap somewhere else
            
            if (picture.classList.contains("picked"))
            {
                ringViewerImage.src = picture.src;
                ringViewerImage.alt = picture.alt;
                ringViewerInfo.textContent = picture.alt;
                ringViewer.classList.add("open");
                return;
            }

                resumeRing();
            picture.classList.add("picked");
            ring.classList.add("paused");

            ringLabel.textContent = picture.alt;
            ringLabel.classList.add("show");
        });
    });

   
    document.addEventListener("click", resumeRing);
}

            const allChapters = document.querySelectorAll(".chapter");

            const chapterWatcher = new IntersectionObserver(function (watchedItems)
        {
                    watchedItems.forEach(function (item)
                {
                            if (item.isIntersecting)
                            {
                                    item.target.classList.add("visible");
                            }
                });
        });

                    allChapters.forEach(function (chapter)
                {
                        chapterWatcher.observe(chapter);
                });
            
        if (timeline)
        {
            timeline.addEventListener("wheel", function (event)
        {
                if (window.innerWidth >= 768 && Math.abs(event.deltaY) > Math.abs(event.deltaX))
                {
                        event.preventDefault();         
                        timeline.scrollLeft += event.deltaY;
                }
        }, {passive: false});
        }

        document.addEventListener("touchstart", function () {}, true);
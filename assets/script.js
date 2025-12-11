// script.js

// Run when DOM is ready
$(function () {
    // Smooth scroll for internal links (if any on same page)
    $('a[href^="#"]').on('click', function (e) {
        var target = $($(this).attr('href'));
        if (target.length) {
            e.preventDefault();
            $('html, body').animate(
                { scrollTop: target.offset().top - 70 },
                500
            );
        }
    });

    // Back to top button
    const backToTopBtn = $('<button id="backToTop">↑ Top</button>');
    $('body').append(backToTopBtn);

    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 200) {
            backToTopBtn.fadeIn(200);
        } else {
            backToTopBtn.fadeOut(200);
        }
    });

    backToTopBtn.on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 500);
    });
});

$(document).ready(function() {
    console.log("SMK Bakti Idata Website - jQuery Ready!");

    // 1. Highlight Active Menu Based on Current URL
    var currentPath = window.location.pathname.split("/").pop();
    if (currentPath === "") {
        currentPath = "index.html";
    }
    
    $('.navbar-nav .nav-link').each(function() {
        var href = $(this).attr('href');
        if (currentPath === href) {
            $(this).addClass('active');
        } else {
            $(this).removeClass('active');
        }
    });

    // 2. Navbar Scroll Effect
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').css({
                'padding-top': '10px',
                'padding-bottom': '10px',
                'background-color': 'rgba(15, 23, 42, 0.98)'
            });
        } else {
            $('.navbar').css({
                'padding-top': '15px',
                'padding-bottom': '15px',
                'background-color': 'rgba(15, 23, 42, 0.95)'
            });
        }
        
        // Trigger fade-in scroll animation
        revealOnScroll();
    });

    // 3. Fade-in-up on Scroll Animation
    function revealOnScroll() {
        var windowHeight = $(window).height();
        var scrollTop = $(window).scrollTop();
        
        $('.fade-in-up').each(function() {
            var elementTop = $(this).offset().top;
            // Reveal element when it enters 85% of the viewport height
            if (scrollTop + windowHeight * 0.85 > elementTop) {
                $(this).addClass('visible');
            }
        });
    }

    // Run once at start to reveal elements already in view
    revealOnScroll();

    // 4. Contact Form Interaction (jQuery)
    $('#contactForm').on('submit', function(e) {
        e.preventDefault(); // Stop default form submit
        
        // Get form values
        var name = $('#formName').val();
        var email = $('#formEmail').val();
        var message = $('#formMessage').val();

        // Simple validation check
        if(name === "" || email === "" || message === "") {
            showAlert('error', 'Semua bidang formulir harus diisi!');
            return;
        }

        // Simulating successful submit
        var submitBtn = $(this).find('button[type="submit"]');
        var originalText = submitBtn.html();
        
        submitBtn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Mengirim...');

        setTimeout(function() {
            submitBtn.prop('disabled', false).html(originalText);
            showAlert('success', 'Terima kasih, ' + name + '! Pesan Anda telah berhasil terkirim. Kami akan menghubungi Anda segera.');
            $('#contactForm')[0].reset();
        }, 1500);
    });

    // Custom Alert Notification Function using jQuery
    function showAlert(type, message) {
        // Remove existing alert if any
        $('.custom-alert').remove();

        var alertClass = type === 'success' ? 'alert-success' : 'alert-danger';
        var alertTitle = type === 'success' ? 'Sukses!' : 'Kesalahan!';
        
        var alertHtml = `
            <div class="alert ${alertClass} alert-dismissible fade show custom-alert shadow-sm border-0 position-fixed" 
                 style="top: 80px; right: 20px; z-index: 9999; max-width: 350px; border-radius: 12px;" role="alert">
                <strong>${alertTitle}</strong> ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;
        
        $('body').append(alertHtml);
        
        // Auto-close alert after 5 seconds
        setTimeout(function() {
            $('.custom-alert').fadeOut('slow', function() {
                $(this).remove();
            });
        }, 5000);
    }

    // 5. Interactive Major Details in Jurusan Page (jQuery custom interactive tabs)
    $('.jurusan-btn').on('click', function(e) {
        e.preventDefault();
        
        // Remove active class from buttons
        $('.jurusan-btn').removeClass('active');
        $(this).addClass('active');

        // Target content
        var targetContent = $(this).attr('data-target');

        // Hide other contents with slideUp and show active one with slideDown
        $('.jurusan-detail-content').slideUp(300);
        $('#' + targetContent).delay(300).slideDown(400);
    });
});

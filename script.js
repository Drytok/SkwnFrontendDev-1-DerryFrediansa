$(document).ready(function () {
    // Tampilkan loading spinner
    $('#loading').fadeIn();

    // Gunakan Fake Store API - mereka punya kategori furniture/electronics dengan gambar bagus
    $.ajax({
        url: 'https://fakestoreapi.com/products/category/electronics', 
        // Bisa juga pakai: 'https://fakestoreapi.com/products?limit=8'
        method: 'GET',
        success: function (products) {
            // Sembunyikan loading
            $('#loading').fadeOut();

            // Filter produk agar terlihat seperti furniture (sebenarnya electronics, tapi gambarnya bagus)
            // Atau kita bisa modify title agar terlihat seperti furniture
            const furnitureProducts = products.map((product, index) => {
                // Ubah judul agar terlihat seperti furniture
                const furnitureTitles = [
                    'Modern Wooden Desk',
                    'Minimalist Bookshelf',
                    'Luxury Office Chair',
                    'Scandinavian Side Table',
                    'Industrial Floor Lamp',
                    'Velvet Accent Chair',
                    'Rustic Coffee Table',
                    'Contemporary Bed Frame'
                ];
                
                return {
                    ...product,
                    title: furnitureTitles[index % furnitureTitles.length],
                    category: 'Furniture'
                };
            });

            // Generate HTML untuk setiap produk
            let productsHtml = '';
            furnitureProducts.forEach((product, index) => {
                // Delay animasi berdasarkan index
                const delay = index * 0.1;
                
                productsHtml += `
                    <div class="product-card" style="animation-delay: ${delay}s">
                        <div class="product-image">
                            <img src="${product.image}" alt="${product.title}" loading="lazy">
                        </div>
                        <div class="product-info">
                            <h3>${product.title}</h3>
                            <p class="product-category">${product.category}</p>
                            <p class="product-price">$${product.price.toFixed(2)}</p>
                            <button class="add-to-cart" data-id="${product.id}">
                                <i class="fas fa-shopping-cart"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                `;
            });

            // Masukkan ke grid
            $('#product-grid').html(productsHtml);

            // Animasi tambahan untuk tombol Add to Cart
            $('.add-to-cart').on('click', function(e) {
                e.stopPropagation();
                const button = $(this);
                
                // Animasi klik
                button.css('transform', 'scale(0.95)');
                setTimeout(() => button.css('transform', 'scale(1)'), 200);
                
                // Ganti teks sementara
                const originalText = button.html();
                button.html('<i class="fas fa-check"></i> Added!');
                
                setTimeout(() => {
                    button.html(originalText);
                }, 1500);
            });

        },
        error: function (xhr, status, error) {
            $('#loading').fadeOut();
            console.error('Error fetching products:', error);
            
            // Tampilkan pesan error
            $('#product-grid').html(`
                <div style="text-align: center; padding: 2rem; grid-column: 1/-1;">
                    <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: #e74c3c;"></i>
                    <h3>Oops! Failed to load products</h3>
                    <p>Please try again later</p>
                </div>
            `);
        }
    });

    // Smooth scroll untuk navigasi
    $('a[href*="#"]').on('click', function(e) {
        e.preventDefault();
        const target = $(this.hash);
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });

    // Animasi scroll untuk produk
    $(window).on('scroll', function() {
        $('.product-card').each(function() {
            const elementTop = $(this).offset().top;
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();
            
            if (elementTop < viewportBottom - 100) {
                $(this).css('opacity', '1').css('transform', 'translateY(0)');
            }
        });
    });
});
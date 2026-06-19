/** 34
 * Select Image
 * Button Quantity
 * Delete File
 * Go Top
 * Variant Picker
 * Sidebar Mobile
 * Stagger Wrap
 * Header Sticky
 * Total Price Variant
 * Handle Progress
 * Handle Footer
 * Infinite Slide
 * Add Wishlist
 * Handle Sidebar Filter
 * Coupon Copy
 * Parallaxie
 * Update Compare Empty
 * Delete Wishlist
 * Click Active
 * Handle Mobile Menu
 * Color Swatch Product
 * Custom Dropdown
 * Bottom Sticky
 * Show Password
 * Change Image Dashboard
 * Select Category
 * Hover Pin
 * Rate Click
 * Couter
 * Update Bundle Total
 * Offcanvas Quick View
 * Popup Product Action
 * Write Review
 * Preloader
 */

(function ($) {
    "use strict";

    /* Select Image
    -------------------------------------------------------------------------*/
    var dropdownSelect = function () {
        if ($(".tf-dropdown-select").length > 0) {
            const selectIMG = $(".tf-dropdown-select");

            selectIMG.find("option").each((idx, elem) => {
                const selectOption = $(elem);
                const imgURL = selectOption.attr("data-thumbnail");
                if (imgURL) {
                    selectOption.attr("data-content", `<img src="${imgURL}" alt="Country" /> ${selectOption.text()}`);
                }
            });
            selectIMG.selectpicker({
                dropupAuto: false
            });
            selectIMG.each(function () {
                if ($(this).hasClass("is-openup")) {
                    $(this).parent().addClass("dropup");
                }
            });
        }
    };

    /* Button Quantity
    -------------------------------------------------------------------------*/
    var btnQuantity = function () {
        $(".minus-btn").on("click", function (e) {
            e.preventDefault();
            var $this = $(this);
            var $input = $this.closest("div").find("input");
            var value = parseInt($input.val(), 10);

            if (value > 1) {
                value = value - 1;
            }
            $input.val(value);
        });

        $(".plus-btn").on("click", function (e) {
            e.preventDefault();
            var $this = $(this);
            var $input = $this.closest("div").find("input");
            var value = parseInt($input.val(), 10);

            if (value > -1) {
                value = value + 1;
            }
            $input.val(value);
        });
    };

    /* Delete File 
    -------------------------------------------------------------------------*/
    var deleteFile = function (e) {
        function updateCount() {
            var count = $(".list-file-delete .file-delete").length;
            $(".prd__count").text(count);
        }

        function updateTotalPrice() {
            var total = 0;

            $(".list-file-delete .mini-product-cart").each(function () {
                var priceText = $(this).find(".tf-mini-card-price").text().replace("$", "").replace(",", "").trim();
                var price = parseFloat(priceText);
                if (!isNaN(price)) {
                    total += price;
                }
            });

            var formatted = total.toLocaleString("en-US", { style: "currency", currency: "USD" });
            $(".tf-totals-total-value").text(formatted);
        }

        function updatePriceEach() {
            $(".each-prd").each(function () {
                var priceText = $(this).find(".each-price").text().replace("$", "").replace(",", "").trim();
                var price = parseFloat(priceText);
                var quantity = parseInt($(this).find(".quantity-product").val(), 10);
                if (!isNaN(price) && !isNaN(quantity)) {
                    var subtotal = price * quantity;
                    var formatted = subtotal.toLocaleString("en-US", { style: "currency", currency: "USD" });
                    $(this).find(".each-subtotal-price").text(formatted);
                }
            });
        }

        function updateTotalPriceEach() {
            var total = 0;
            $(".each-list-prd .each-prd").each(function () {
                var priceText = $(this)
                    .find(".each-subtotal-price")
                    .text()
                    .replace(/[$,]/g, "")
                    .trim();

                var subtotal = parseFloat(priceText);

                if (!isNaN(subtotal)) {
                    total += subtotal;
                }
            });

            var formatted = total.toLocaleString("en-US", {
                style: "currency",
                currency: "USD"
            });

            $(".each-total-price").text(formatted);
            var discount = total + total * 0.1;

            var formattedDiscount = discount.toLocaleString("en-US", {
                style: "currency",
                currency: "USD"
            });

            $(".each-total-price_discount").text(formattedDiscount);
        }


        function checkListEmpty() {
            $(".wrap-empty_text").each(function () {
                var $listEmpty = $(this);
                var $textEmpty = $listEmpty.find(".box-text_empty");
                var $otherChildren = $listEmpty.find(".list-empty").children().not(".box-text_empty");
                var $boxEmpty = $listEmpty.find(".box-empty_clear");
                var $progress = $listEmpty
                    .closest(".popup-shopping-cart")
                    .find(".tf-progress-bar .value");


                if ($otherChildren.length > 0) {
                    $textEmpty.hide();
                } else {
                    $textEmpty.show();
                    $boxEmpty.hide();
                    if ($textEmpty.is(":visible")) {
                        $(".tf-mini-cart-items").css("height", "100%");
                        $progress.css("width", "0%");
                    }
                }
            });
        }

        if ($(".main-list-clear").length) {
            $(".main-list-clear").each(function () {
                var $mainList = $(this);

                $mainList.find(".clear-list-empty").on("click", function () {
                    $mainList.find(".list-empty").children().not(".box-text_empty").remove();
                    checkListEmpty();
                });
            });
        }
        function ortherDel() {
            $(".container .orther-del").remove();
        }
        $(".list-file-delete").on("input", ".quantity-product", function () {
            updateTotalPrice();
        });

        $(".list-file-delete,.each-prd").on("click", ".minus-quantity, .plus-quantity", function () {
            var $quantityInput = $(this).siblings(".quantity-product");
            var currentQuantity = parseInt($quantityInput.val(), 10);

            if ($(this).hasClass("plus-quantity")) {
                $quantityInput.val(currentQuantity + 1);
            } else if ($(this).hasClass("minus-quantity") && currentQuantity > 1) {
                $quantityInput.val(currentQuantity - 1);
            }

            updateTotalPrice();
            updatePriceEach();
            updateTotalPriceEach();
        });

        $(".remove").on("click", function (e) {
            e.preventDefault();
            var $this = $(this);
            $this.closest(".file-delete").remove();
            updateCount();
            updateTotalPrice();
            checkListEmpty();
            updateTotalPriceEach();
            ortherDel();
        });

        $(".clear-file-delete").on("click", function (e) {
            e.preventDefault();
            $(this).closest(".list-file-delete").find(".file-delete").remove();
            updateCount();
            updateTotalPrice();
            checkListEmpty();
            updateTotalPriceEach();
        });
        checkListEmpty();
        updateCount();
        updateTotalPrice();
        updatePriceEach();
        updateTotalPriceEach();
    };

    /* Go Top
    -------------------------------------------------------------------------*/
    var goTop = function () {
        var $goTop = $("#goTop");
        var $borderProgress = $(".border-progress");

        $(window).on("scroll", function () {
            var scrollTop = $(window).scrollTop();
            var docHeight = $(document).height() - $(window).height();
            var scrollPercent = (scrollTop / docHeight) * 100;
            var progressAngle = (scrollPercent / 100) * 360;

            $borderProgress.css("--progress-angle", progressAngle + "deg");

            if (scrollTop > 100) {
                $goTop.addClass("show");
            } else {
                $goTop.removeClass("show");
            }
        });

        $goTop.on("click", function () {
            $("html, body").animate({ scrollTop: 0 }, 0);
        });
    };

    /* Sidebar Mobile
    -------------------------------------------------------------------------*/
    var sidebarMobile = function () {
        if ($(".sidebar-content-wrap").length > 0) {
            var sidebar = $(".sidebar-content-wrap").html();
            $(".sidebar-mobile-append").append(sidebar);
        }
    };

    /* Stagger Wrap
    -------------------------------------------------------------------------*/
    var staggerWrap = function () {
        if ($(".stagger-wrap").length) {
            var count = $(".stagger-item").length;
            for (var i = 1, time = 0.2; i <= count; i++) {
                $(".stagger-item:nth-child(" + i + ")")
                    .css("transition-delay", time * i + "s")
                    .addClass("stagger-finished");
            }
        }
    };

    /* Modal Second
    -------------------------------------------------------------------------*/
    var clickModalSecond = function () {
        $(".show-shopping-cart").on("click", function () {
            $("#shoppingCart").modal("show");
        });
        $(".btn-icon-action.wishlist").on("click", function () {
            $("#wishlist").modal("show");
        });

        $(".btn-add-to-cart").on("click", function () {
            $(".tf-add-cart-success").addClass("active");
        });
        $(".tf-add-cart-success .tf-add-cart-close").on("click", function () {
            $(".tf-add-cart-success").removeClass("active");
        });

        $(".btn-add-note, .btn-estimate-shipping, .btn-add-gift,.btn-add-coupon").on("click", function () {
            var classList = {
                "btn-add-note": ".add-note",
                "btn-estimate-shipping": ".estimate-shipping",
                "btn-add-gift": ".add-gift",
                "btn-add-coupon": ".add-coupon",
            };

            $.each(classList, function (btnClass, targetClass) {
                if ($(event.currentTarget).hasClass(btnClass)) {
                    $(targetClass).addClass("open");
                }
            });
        });

        $(".btn-checkout-note, .btn-checkout-shipping, .btn-checkout-gift").on("click", function () {
            const map = {
                "btn-checkout-note": ".active-checkout-note",
                "btn-checkout-shipping": ".active-checkout-shipping",
                "btn-checkout-gift": ".active-checkout-gift",
            };

            const $btn = $(this);
            let target = null;

            Object.keys(map).forEach(cls => {
                if ($btn.hasClass(cls)) {
                    target = map[cls];
                }
            });

            if (!target) return;

            const isOpen = $(target).hasClass("open");

            $(".active-checkout-note, .active-checkout-shipping, .active-checkout-gift").removeClass("open");

            if (!isOpen) {
                $(target).addClass("open");
            }
        });

        $(".tf-mini-cart-tool-close").on("click", function () {
            $(".tf-mini-cart-tool-openable").removeClass("open");
        });
    };

    /* Header Sticky
    -------------------------------------------------------------------------*/
    var headerFix = function () {
        let navbarHeight = $("header").outerHeight();
        let didScroll = false;

        const $header = $("header");
        const headerOriginalOffset = $header.offset().top;
        const stickyOffset = 150;

        const $stickyTop = $(
            ".sticky-top,.sticky-xl-top, .sticky-lg-top, .sticky-md-top"
        );

        $(window).on("scroll", function () {
            didScroll = true;
        });

        function handleHeader() {
            const st = $(window).scrollTop();
            navbarHeight = $header.outerHeight();

            let isInHideSection = false;

            $(".scroll-hide-head").each(function () {
                const offsetTop = $(this).offset().top;
                const offsetBottom = offsetTop + $(this).outerHeight();

                if (
                    st + navbarHeight > offsetTop &&
                    st < offsetBottom
                ) {
                    isInHideSection = true;
                    return false;
                }
            });

            if (isInHideSection) {
                $header.css("top", `-${navbarHeight}px`);
                $stickyTop.css("top", "15px");
                return;
            }

            const isFixed =
                st > headerOriginalOffset + stickyOffset;

            $header
                .toggleClass("header-fixed", isFixed)
                .css("top", isFixed ? "0" : `-${navbarHeight}px`);

            $stickyTop.each(function () {
                const $el = $(this);
                const offset = $el.hasClass("no-offset") ? 0 : 15;

                $el.css(
                    "top",
                    isFixed
                        ? `${navbarHeight + offset}px`
                        : `${offset}px`
                );
            });
        }

        handleHeader();

        setInterval(function () {
            if (didScroll) {
                handleHeader();
                didScroll = false;
            }
        }, 250);
    };

    /* Total Price Variant
    -------------------------------------------------------------------------*/
    var totalPriceVariant = function () {
        $("#tfProductInfoWrap").each(function () {
            var productItem = $(this);
            var priceEl = productItem.find(".price-on-sale");
            var quantityInput = productItem.find(".tf-product-variant .quantity-product");
            if (!priceEl.data("price")) {
                var initialPrice = parseFloat(priceEl.text().replace("$", "").replace(/,/g, ""));
                priceEl.data("price", initialPrice);
            }
            productItem.find(".size-btn").on("click", function () {
                var rawPrice = $(this).attr("data-price");
                var newPrice = parseFloat(rawPrice.replace(/,/g, "")) || basePrice;
                quantityInput.val(1);
                productItem.find(".price-on-sale")
                    .text(`$${newPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}`)
                    .data("price", newPrice);
                updateTotalPrice(newPrice, productItem);
            });
            productItem.find(".color-btn").on("click", function () {
                var rawPrice = $(this).attr("data-price");
                if (!rawPrice) return;

                var newPrice = parseFloat(rawPrice.replace(/,/g, ""));
                quantityInput.val(1);

                productItem.find(".price-on-sale")
                    .text(`$${newPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}`)
                    .data("price", newPrice);

                updateTotalPrice(newPrice, productItem);
            });
            productItem.find(".btn-increase").on("click", function () {
                var currentQuantity = parseInt(quantityInput.val(), 10);
                quantityInput.val(currentQuantity + 1);
                updateTotalPrice(null, productItem);
            });

            productItem.find(".btn-decrease").on("click", function () {
                var currentQuantity = parseInt(quantityInput.val(), 10);
                if (currentQuantity > 1) {
                    quantityInput.val(currentQuantity - 1);
                    updateTotalPrice(null, productItem);
                }
            });

            function updateTotalPrice(price, scope) {
                var currentPrice = price || parseFloat(scope.find(".price-on-sale").data("price"));
                var quantity = parseInt(scope.find(".quantity-product").val(), 10);

                var totalPrice = currentPrice * quantity;
                scope.find(".price-add").text(
                    `$${totalPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}`
                );

                var oldPrice = currentPrice * 1.2;
                scope.find(".price-on-old").text(
                    `$${oldPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}`
                );
            }
            updateTotalPrice(null, productItem);
        });
    };

    /* Handle Progress
    -------------------------------------------------------------------------*/
    var handleProgress = function () {
        if ($(".progress-cart").length > 0) {
            var progressValue = $(".progress-cart .value").data("progress");
            setTimeout(function () {
                $(".progress-cart .value").css("width", progressValue + "%");
            }, 800);
        }

        function handleProgressBar(showEvent, hideEvent, target) {
            $(target).on(hideEvent, function () {
                $(".tf-progress-bar .value").css("width", "0%");
            });

            $(target).on(showEvent, function () {
                setTimeout(function () {
                    var progressValue = $(".tf-progress-bar .value").data("progress");
                    $(".tf-progress-bar .value").css("width", progressValue + "%");
                }, 600);
            });
        }

        if ($(".popup-shopping-cart").length > 0) {
            handleProgressBar("show.bs.offcanvas", "hide.bs.offcanvas", ".popup-shopping-cart");
        }

        if ($(".popup-shopping-cart").length > 0) {
            handleProgressBar("show.bs.modal", "hide.bs.modal", ".popup-shopping-cart");
        }
    };

    /* Handle Footer
    -------------------------------------------------------------------------*/
    var handleFooter = function () {
        var footerAccordion = function () {
            var args = { duration: 250 };
            $(".footer-heading-mobile").on("click", function () {
                var $parent = $(this).parent(".footer-col-block");
                var $content = $(this).next();

                $parent.toggleClass("open");

                if (!$parent.hasClass("open")) {
                    $content.slideUp(args);
                } else {
                    $content.slideDown(args);
                }
            });
        };

        function handleAccordion() {
            if (window.matchMedia("only screen and (max-width: 575px)").matches) {
                if (!$(".footer-heading-mobile").data("accordion-initialized")) {
                    footerAccordion();
                    $(".footer-heading-mobile").data("accordion-initialized", true);
                }
            } else {
                $(".footer-heading-mobile")
                    .off("click")
                    .removeData("accordion-initialized")
                    .each(function () {
                        $(this).parent(".footer-col-block").removeClass("open").end().next().removeAttr("style");
                    });
            }
        }

        handleAccordion();
        $(window).on("resize", handleAccordion);
    };

    /* Infinite Slide 
    -------------------------------------------------------------------------*/
    var infiniteSlide = function () {
        if ($(".infiniteSlide").length > 0) {
            $(".infiniteSlide").each(function () {
                var $this = $(this);
                var style = $this.data("style") || "left";
                var clone = $this.data("clone") || 2;
                var speed = $this.data("speed") || 50;
                $this.infiniteslide({
                    speed: speed,
                    direction: style,
                    clone: clone,
                });
            });
        }
    };

    /* Add Wishlist
    -------------------------------------------------------------------------*/
    var addWishList = function () {
        $(".btn-add-wishlist,.btn-wishlist, .card-product .wishlist").on("click", function (e) {
            e.preventDefault();
            let $this = $(this);
            let icon = $this.find(".icon");
            let tooltip = $this.find(".tooltip");
            let textWish = $this.find(".text-wish");

            $this.toggleClass("addwishlist");

            if ($this.hasClass("addwishlist")) {
                icon.removeClass("icon-Hearth").addClass("icon-HeartFill");
                tooltip.text("Remove Wishlist");
                textWish.text("Remove Wishlist");
            } else {
                icon.removeClass("icon-HeartFill").addClass("icon-Hearth");
                tooltip.text("Add to Wishlist");
                textWish.text("Add to Wishlist");

            }
        });
    };

    /* Handle Sidebar Filter 
    -------------------------------------------------------------------------*/
    var handleSidebarFilter = function () {
        $("#filterShop,.sidebar-btn").on("click", function () {
            if ($(window).width() <= 1200) {
                $(".sidebar-filter,.overlay-filter").addClass("show");
            }
        });
        $(".close-filter,.overlay-filter").on("click", function () {
            $(".sidebar-filter,.overlay-filter").removeClass("show");
        });
    };

    /* Coupon Copy
    -------------------------------------------------------------------------*/
    var textCopy = function () {
        $(".coupon-copy-wrap,.btn-coppy-text").on("click", function () {
            const couponCode = $(this).find(".coupon-code,.coppyText").text().trim();

            if (navigator.clipboard) {
                navigator.clipboard
                    .writeText(couponCode)
                    .then(function () {
                        alert("Copied! " + couponCode);
                    })
                    .catch(function (err) {
                        alert("Unable to copy: " + err);
                    });
            } else {
                const tempInput = $("<input>");
                $("body").append(tempInput);
                tempInput.val(couponCode).select();
                document.execCommand("copy");
                tempInput.remove();
                alert("Copied! " + couponCode);
            }
        });
    };

    /* Update Compare Empty
    -------------------------------------------------------------------------*/
    var tableCompareRemove = function () {
        $(".remove").on("click", function () {
            let $clickedCol = $(this).closest(".compare-col");
            let colIndex = $clickedCol.index();
            let $rows = $(".compare-row");
            let visibleCols = $(".compare-row:first .compare-col:visible").length;

            if (visibleCols > 4) {
                $rows.each(function () {
                    $(this).find(".compare-col").eq(colIndex).fadeOut(300);
                });
            } else {
                $rows.each(function () {
                    let $cols = $(this).find(".compare-col");
                    let $colToMove = $cols.eq(colIndex);

                    $colToMove.children().fadeOut(300, function () {
                        let $parentRow = $(this).closest(".compare-row");
                        $colToMove.appendTo($parentRow);
                    });
                });
            }
        });
    };

    /* Delete Wishlist
    -------------------------------------------------------------------------*/
    var deleteWishList = function () {

        function checkEmpty() {
            var $sectionWish = $(".section-wishlist");
            var $wishlistInner = $(".wrapper-wishlist");
            var productCount = $wishlistInner.find(".card-product").length;

            var $favorite = $(".wishlist-favorite");
            var $empty = $(".tf-wishlist-empty");

            $(".tf-page-heading_account .number-order_wishlist")
                .text(productCount + " items saved");

            if (productCount === 0) {
                $empty.show();
                $favorite.show();

                $(".tf-page-heading_account .number-order_wishlist")
                    .text("Nothing saved yet");
                $sectionWish.hide();
            } else {
                $empty.hide();
                $favorite.hide();
            }
        }

        $(".wrapper-wishlist").on("click", ".card-product .remove", function (e) {
            e.preventDefault();

            $(this).closest(".card-product").remove();

            checkEmpty();
        });

        checkEmpty();
    };

    /* Click Active 
    -------------------------------------------------------------------------*/
    var clickActive = function () {
        function isAllowed($container) {
            return !$container.hasClass("active-1600") || window.innerWidth < 1600;
        }

        let previousWidth = window.innerWidth;

        $(window).on("resize", function () {
            const currentWidth = window.innerWidth;

            const crossedBreakpoint = (previousWidth < 1600 && currentWidth >= 1600) || (previousWidth >= 1600 && currentWidth < 1600);

            if (crossedBreakpoint) {
                $(".main-action-active").each(function () {
                    $(this).find(".btn-active, .active-item").removeClass("active");
                });

                if (previousWidth < 1600 && currentWidth >= 1600) {
                    $(".main-action-active.active-1600").each(function () {
                        const $container = $(this);
                        const $btn = $container.find(".btn-active");
                        const $item = $container.find(".active-item");

                        $btn.addClass("active");
                        $item.addClass("active");
                    });
                }
            }

            previousWidth = currentWidth;
        });

        $(".btn-active").on("click", function (event) {
            const $container = $(this).closest(".main-action-active");

            if (!isAllowed($container)) return;

            event.stopPropagation();

            const $activeItem = $container.find(".active-item");
            const isResponsive = $container.hasClass("active-1600") && window.innerWidth < 1600;

            if (isResponsive) {
                $(".main-action-active").each(function () {
                    if (this !== $container[0]) {
                        $(this).find(".btn-active, .active-item").removeClass("active");
                    }
                });
            } else {
                $(".main-action-active").each(function () {
                    const $other = $(this);
                    if (this !== $container[0] && (!$other.hasClass("active-1600") || window.innerWidth < 1600)) {
                        $other.find(".btn-active, .active-item").removeClass("active");
                    }
                });
            }

            $(this).toggleClass("active");
            $activeItem.toggleClass("active");
        });

        $(document).on("click", function (event) {
            const isMobile = window.innerWidth < 1600;

            $(".main-action-active").each(function () {
                const $container = $(this);
                const is1600 = $container.hasClass("active-1600");

                if ((is1600 && isMobile) || !is1600) {
                    if (!$(event.target).closest($container).length) {
                        $container.find(".btn-active, .active-item").removeClass("active");
                    }
                }
            });
        });

        $(".choose-option-item").on("click", function () {
            const $container = $(this).closest(".main-action-active");
            if (!isAllowed($container)) return;

            $(this).closest(".choose-option-list").find(".select-option").removeClass("select-option");
            $(this).addClass("select-option");
        });
    };

    /* Handle Mobile Menu
    -------------------------------------------------------------------------*/
    var handleMobileMenu = function () {
        const $desktopMenu = $(".box-nav-menu:not(.not-append)").clone();
        const $mobileMenu = $('<ul class="nav-ul-mb"></ul>');
        const $iconArrow = "ic-custom";
        const $iconArrow2 = "icon-CaretDownV2";

        $desktopMenu.find("> li.menu-item").each(function (i, menuItem) {
            const $item = $(menuItem);
            const $topLink = $item.find("> a.item-link").first();

            const text = $topLink
                .find(".text, .cus-text")
                .first()
                .clone()
                .children()
                .remove()
                .end()
                .text()
                .trim();

            const submenu = $item.find("> .sub-menu");
            const id = "dropdown-menu-" + i;
            const isTopActive = $topLink.hasClass("active");
            const topActiveClass = isTopActive ? "active" : "";

            if (!submenu.length) {
                const href = $topLink.attr("href") || "#";
                $mobileMenu.append(`
                <li class="nav-mb-item">
                    <a href="${href}" class="mb-menu-link ${topActiveClass}">
                        <span>${text}</span>
                    </a>
                </li>
            `);
                return;
            }

            const $liMb = $(`
            <li class="nav-mb-item">
                <a href="#${id}" class="collapsed mb-menu-link ${topActiveClass}"
                   data-bs-toggle="collapse" aria-expanded="false" aria-controls="${id}">
                    <span>${text}</span>
                    <span class="icon ${$iconArrow}"></span>
                </a>
                <div id="${id}" class="collapse"></div>
            </li>
        `);

            const $subNav = $('<ul class="sub-nav-menu"></ul>');
            const $groups = submenu.find(".mega-menu-item.menu-lv-2");

            const isHomeMenu = text.toLowerCase() === "home";
            const $homeDemos = $(".row-demo .demo-item a.demo-name");

            if (isHomeMenu && $homeDemos.length) {
                $homeDemos.each(function () {
                    const $a = $(this);
                    const $demoItem = $a.closest(".demo-item");
                    const href = $a.attr("href") || "#";
                    const isSoon = $demoItem.hasClass("soon");
                    const soonClass = isSoon ? "soon" : "";

                    const text = $a.clone().children(".demo-label").remove().end().text().trim();

                    const $label = $a.find(".demo-label").first();
                    let labelHTML = "";

                    if ($label.length) {
                        const labelText = $label.text().trim();
                        const labelClass = $label.attr("class").replace("demo-label", "").trim();
                        labelHTML = `<span class="demo-label ${labelClass}">${labelText}</span>`;
                    }

                    $subNav.append(`
                    <li>
                        <a href="${href}" class="sub-nav-link ${soonClass}">
                            ${text}
                            ${labelHTML}
                        </a>
                    </li>
                `);
                });
            }

            if ($groups.length) {
                $groups.each(function (j) {
                    const $groupWrap = $(this);
                    const heading = $groupWrap.find(".menu-heading").first().text().trim();
                    if (!heading) return;

                    const subId = `${id}-group-${j}`;
                    const hasActiveChild = $groupWrap.find(".sub-menu_link.active").length > 0;
                    const groupActiveClass = hasActiveChild ? "active" : "";

                    const $group = $(`
                    <li>
                        <a href="#${subId}" class="collapsed sub-nav-link ${groupActiveClass}"
                           data-bs-toggle="collapse" aria-expanded="false" aria-controls="${subId}">
                            <span>${heading}</span>
                            <span class="icon ${$iconArrow2}"></span>
                        </a>
                        <div id="${subId}" class="collapse">
                            <ul class="sub-nav-menu sub-menu-level-2"></ul>
                        </div>
                    </li>
                `);

                    $groupWrap.find(".sub-menu_list > li > a.sub-menu_link").each(function () {
                        const $a = $(this);
                        const href = $a.attr("href") || "#";
                        const html = $a.html();
                        const activeClass = $a.hasClass("active") ? "active" : "";

                        if (html && html.trim()) {
                            $group.find(".sub-menu-level-2").append(`
                            <li>
                                <a href="${href}" class="sub-nav-link ${activeClass}">${html}</a>
                            </li>
                        `);
                        }
                    });

                    $subNav.append($group);
                });
            } else {
                submenu.find("> .sub-menu_list > li").each(function (j) {
                    const $li = $(this);
                    const $a = $li.find("> a.sub-menu_link").first();
                    const href = $a.attr("href") || "#";
                    const text = $a.find(".text").length
                        ? $a.find(".text").first().text().trim()
                        : $a.clone().children("i").remove().end().text().trim();

                    const activeClass = $a.hasClass("active") ? "active" : "";
                    const hasLv2 = $li.hasClass("has-menu_lv2");
                    const subIdLv2 = `${id}-lv2-${j}`;

                    if (!hasLv2) {
                        $subNav.append(`
                        <li>
                            <a href="${href}" class="sub-nav-link ${activeClass}">
                                ${text}
                            </a>
                        </li>
                    `);
                    } else {
                        const $group = $(`
                        <li>
                            <a href="#${subIdLv2}" class="collapsed sub-nav-link"
                               data-bs-toggle="collapse" aria-expanded="false" aria-controls="${subIdLv2}">
                                ${text}
                                <span class="icon ${$iconArrow2}"></span>
                            </a>
                            <div id="${subIdLv2}" class="collapse">
                                <ul class="sub-nav-menu sub-menu-level-2"></ul>
                            </div>
                        </li>
                    `);

                        $li.find("> .sub-menu-lv2 > li > a.sub-menu_link").each(function () {
                            const $lv2a = $(this);
                            const lv2Href = $lv2a.attr("href") || "#";
                            const lv2Text = $lv2a.text().trim();
                            const lv2Active = $lv2a.hasClass("active") ? "active" : "";

                            $group.find(".sub-menu-level-2").append(`
                            <li>
                                <a href="${lv2Href}" class="sub-nav-link ${lv2Active}">
                                    ${lv2Text}
                                </a>
                            </li>
                        `);
                        });

                        $subNav.append($group);
                    }
                });
            }

            $liMb.find(`#${id}`).append($subNav);
            $mobileMenu.append($liMb);
        });

        $("#wrapper-menu-navigation").empty().append($mobileMenu);
    };
    /* Color Swatch Product
    -------------------------------------------------------------------------*/
    var swatchProduct = function () {
        if ($(".card-product, .banner-card_product").length > 0) {
            $(".color-swatch").on("click mouseover", function () {
                var $swatch = $(this);
                var swatchColor = $swatch.find("img:not(.swatch-img)").attr("src");
                var imgProduct = $swatch.closest(".card-product, .banner-card_product").find(".img-product");
                var colorLabel = $swatch.find(".color-label").text().trim();
                imgProduct.attr("src", swatchColor);
                $swatch.closest(".card-product, .banner-card_product").find(".quick-variant-color .variant-value").text(colorLabel);
                $swatch.closest(".card-product, .banner-card_product").find(".color-swatch.active").removeClass("active");
                $swatch.addClass("active");
            });
        }
    };

    /* Bottom Sticky
    -------------------------------------------------------------------------*/
    var scrollBottomSticky = function () {
        if (!$("footer").length) return;

        var footerOffset = $("footer").offset().top;

        $(window).on("scroll", function () {
            var addToCart = $(".section-product-single .btn-action-price")[0];
            var myElement = $(".tf-sticky-btn-atc");
            var scrollTopBtn = $(".shopify-section .scroll-top");
            var toolbar = $(".tf-toolbar");

            if (!addToCart) return;

            var rect = addToCart.getBoundingClientRect();

            var scrollBottom = $(window).scrollTop() + $(window).height();

            if (scrollBottom >= footerOffset) {
                myElement.removeClass("show");
                scrollTopBtn.css("bottom", "");
                return;
            }

            if (rect.bottom < 0) {
                myElement.addClass("show");

                if (myElement.hasClass("show")) {
                    var stickyHeight = myElement.outerHeight() + 10;
                    scrollTopBtn.css("bottom", stickyHeight + "px");

                    if (window.matchMedia("(max-width: 1199px)").matches && toolbar.length) {
                        stickyHeight += toolbar.outerHeight();
                    }

                    scrollTopBtn.css("bottom", stickyHeight + "px");
                }
            } else {
                myElement.removeClass("show");
                scrollTopBtn.css("bottom", "");
            }
        });
    };

    /* Show Password 
    -------------------------------------------------------------------------*/
    var showPassword = function () {
        $(".toggle-pass").on("click", function () {
            const wrapper = $(this).closest(".password-wrapper");
            const input = wrapper.find(".password-field");
            const icon = $(this);

            if (input.attr("type") === "password") {
                input.attr("type", "text");
                icon.removeClass("icon-EyeSlash").addClass("icon-EyeOpen");
            } else {
                input.attr("type", "password");
                icon.removeClass("icon-EyeOpen").addClass("icon-EyeSlash");
            }
        });
    };

    /* Rate Click
    -------------------------------------------------------------------------*/
    var rateClick = () => {
        const stars = document.querySelectorAll(".rate-click .icon");
        let selectedRating = 0;

        stars.forEach((star, idx) => {
            star.addEventListener("mouseenter", () => {
                resetHover();
                for (let i = 0; i <= idx; i++) {
                    stars[i].classList.add("hover");
                }
            });

            star.addEventListener("mouseleave", () => {
                resetHover();
            });
            star.addEventListener("click", () => {
                selectedRating = idx + 1;
                resetActive();
                for (let i = 0; i < selectedRating; i++) {
                    stars[i].classList.add("active");
                }
            });
        });

        function resetHover() {
            stars.forEach(s => s.classList.remove("hover"));
        }

        function resetActive() {
            stars.forEach(s => s.classList.remove("active"));
        }
    }

    /* Update Bundle Total 
    -------------------------------------------------------------------------*/
    var updateBundleTotal = function () {
        var $bundleItems = $(".list-bundle-prd .order-item");

        var updateBundleTotal = function () {
            var totalPrice = 0;
            $bundleItems.each(function () {
                var $this = $(this);
                if ($this.find(".tf-check").prop("checked")) {
                    var newPrice = parseFloat($this.find(".quantity-price").text().replace(/[$,]/g, "")) || 0;

                    totalPrice += newPrice;
                }
            });

            $(".total-price-bundle").text(`$${totalPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}`);
        };

        updateBundleTotal();

        $(".tf-check").on("change", function () {
            updateBundleTotal();
        });
    };

    /* Write Review
    -------------------------------------------------------------------------*/
    var writeReview = function () {
        $(".write-cancel-review-wrap").on("click", ".btn-comment-review", function () {
            $(this)
                .closest(".write-cancel-review-wrap")
                .toggleClass("write-review");
        });
    };

    /* Offcanvas Quick View
    -------------------------------------------------------------------------*/
    var offcanvasQuickView = () => {
        var scrollContainer = $(".canvas-quickview .wrapper-scroll-quickview");

        function isHorizontalMode() {
            return window.innerWidth < 767;
        }

        function getTargetScroll(target, isHorizontal) {
            return isHorizontal
                ? target.offset().left -
                scrollContainer.offset().left +
                scrollContainer.scrollLeft()
                : target.offset().top -
                scrollContainer.offset().top +
                scrollContainer.scrollTop();
        }

        function formatPrice(price) {
            return "$" + Number(price).toFixed(2);
        }

        function updateTotalPrice() {
            const qty =
                parseInt($(".quantity-product").val(), 10) || 1;

            const price =
                parseFloat(
                    $(".variant-size .size-btn_quick.active").data("price")
                ) || 0;

            $(".price-add").text(
                formatPrice(price * qty)
            );
        }

        $(".btnScrollQuickView").on("click", function () {
            const $btn = $(this);
            const color = $btn.data("scroll-quickview");

            const target = $(
                `.itemScrollQuickView[data-scroll-quickview="${color}"]`
            );

            if (!target.length) return;

            const isHorizontal = isHorizontalMode();
            const targetScroll = getTargetScroll(target, isHorizontal);

            scrollContainer.animate(
                isHorizontal
                    ? { scrollLeft: targetScroll }
                    : { scrollTop: targetScroll },
                600
            );

            $(".color-btn_quick").removeClass("active");
            $btn.addClass("active");

            $(".variant-color .variant-picker-label-value").text(
                color
            );
        });

        $(".size-btn_quick:not(.disabled)").on("click", function () {
            const $btn = $(this);

            const size = $btn.data("size");
            const price = parseFloat($btn.data("price"));

            $(".size-btn_quick").removeClass("active");
            $btn.addClass("active");

            $(".variant-size .variant-picker-label-value").text(
                size
            );

            $(".priceFirst").text(
                formatPrice(price)
            );
            const priceEnd = price * 1.3;

            $(".priceEnd").text(
                formatPrice(priceEnd)
            );

            updateTotalPrice();
        });

        $(".plus-prd").on("click", function () {
            const $input = $(".quantity-product");

            let value =
                parseInt($input.val(), 10) || 1;

            if (value > -1) {
                value = value + 1;
            }

            $input.val(value);

            updateTotalPrice();
        });

        $(".minus-prd").on("click", function () {
            const $input = $(".quantity-product");

            let value =
                parseInt($input.val(), 10) || 1;

            if (value > 1) {
                value = value - 1;
            }

            $input.val(value);

            updateTotalPrice();
        });
        function initPrice() {
            const $activeSize = $(".variant-size .size-btn_quick.active");

            if (!$activeSize.length) return;

            const price = parseFloat($activeSize.data("price"));
            const size = $activeSize.data("size");

            $(".variant-size .variant-picker-label-value").text(size);

            $(".priceFirst").text(
                formatPrice(price)
            );

            $(".priceEnd").text(
                formatPrice(price * 1.3)
            );

            updateTotalPrice();
        }
        initPrice();
    };

    /* Shop Cart
    -------------------------------------------------------------------------*/
    var shopCart = () => {
        $("#shoppingCart")
            .on("show.bs.offcanvas", function () {
                $(this).addClass("is-active");
            })
            .on("hide.bs.offcanvas", function () {
                $(this).removeClass("is-active");
            });
    }

    /* Change Image Dashboard 
    -------------------------------------------------------------------------*/
    var changeImageDash = function () {
        if ($(".avatarPreview").length > 0) {
            const fileInput = document.getElementById("fileInput");
            const fileName = document.getElementById("fileName");
            const avatarPreview = document.getElementById("avatarPreview");
            fileInput.addEventListener("change", function () {
                const file = this.files[0];

                if (file) {
                    fileName.textContent = file.name;
                    fileName.style.color = "#333";

                    const reader = new FileReader();
                    reader.onload = function (e) {
                        avatarPreview.src = e.target.result;
                        avatarPreview.style.display = "block";
                    };
                    reader.readAsDataURL(file);
                } else {
                    fileName.textContent = "No File Choose";
                    avatarPreview.style.display = "none";
                }
            });
        }
    };

    /* Check Box Transfer Checkout Page
        -------------------------------------------------------------------------*/
    var checkOut = function () {
        $("#checkout-btn").on("click", function () {
            if ($("#checkOutAgree").is(":checked")) {
                window.location.href = "checkout.html";
            } else {
                alert("Please agree to the Terms and Conditions before continuing.");
            }
        });
    };

    /* Click Scroll
    -------------------------------------------------------------------------*/
    var clickScroll = () => {
        $(document).on("click", ".click-scroll", function (e) {
            e.preventDefault();

            var targetId = $(this).attr("href");
            var target = $(targetId);

            if (target.length) {
                var headerHeight = $("header").outerHeight() || 0;
                var offsetTop = target.offset().top - headerHeight - 15;

                $("html, body").animate({
                    scrollTop: offsetTop
                }, 100);
            }
        });
    }

    /* Privacy Active
    -------------------------------------------------------------------------*/
    var privacy = () => {
        document.addEventListener("scroll", function () {
            const links = document.querySelectorAll('.list-name-privacy a[href^="#"]');

            links.forEach(link => {
                const id = link.getAttribute("href");

                if (!id || id === "#") return;

                const section = document.querySelector(id);
                if (!section) return;

                const rect = section.getBoundingClientRect();
                const triggerPoint = window.innerHeight * 0.3;

                const inView = rect.top <= triggerPoint && rect.bottom > triggerPoint;

                if (inView) {
                    links.forEach(l => l.classList.remove("active"));
                    link.classList.add("active");
                }
            });
        });
    }

    /* Filter Vehicle
    -------------------------------------------------------------------------*/
    var filterVehicle = () => {

        const vehicleData = {
            Toyota: {
                Camry: {
                    2024: ["2.5L I4", "3.5L V6"],
                    2025: ["2.5L Hybrid"],
                    2026: ["2.5L Hybrid"]
                },
                Corolla: {
                    2024: ["1.8L I4"],
                    2025: ["2.0L Hybrid"],
                    2026: ["2.0L Hybrid"]
                },
                RAV4: {
                    2024: ["2.5L I4", "2.5L Hybrid"],
                    2025: ["2.5L Hybrid"],
                    2026: ["2.5L Plug-in Hybrid"]
                }
            },

            BMW: {
                "3 Series": {
                    2024: ["320i 2.0T"],
                    2025: ["330i 2.0T"],
                    2026: ["M340i 3.0T"]
                },
                X5: {
                    2024: ["3.0L I6"],
                    2025: ["3.0L I6"],
                    2026: ["4.4L V8"]
                },
                X3: {
                    2024: ["2.0L Turbo"],
                    2025: ["2.0L Turbo"],
                    2026: ["M40i 3.0L Turbo"]
                }
            },

            Porsche: {
                Cayenne: {
                    2024: ["3.0L Turbo V6"],
                    2025: ["3.0L Turbo V6"],
                    2026: ["4.0L V8"]
                },
                "911 Carrera": {
                    2024: ["3.0L Twin Turbo"],
                    2025: ["3.0L Twin Turbo"],
                    2026: ["3.0L Twin Turbo"]
                },
                Macan: {
                    2024: ["2.0L Turbo"],
                    2025: ["2.9L Twin Turbo V6"],
                    2026: ["Electric"]
                }
            },

            Mercedes: {
                "C-Class": {
                    2024: ["C300 2.0L Turbo"],
                    2025: ["C300 2.0L Turbo"],
                    2026: ["AMG C43 2.0L Turbo Hybrid"]
                },
                "E-Class": {
                    2024: ["E350 2.0L Turbo"],
                    2025: ["E450 3.0L Turbo"],
                    2026: ["E53 AMG Hybrid"]
                },
                GLE: {
                    2024: ["GLE350 2.0L Turbo"],
                    2025: ["GLE450 3.0L Turbo"],
                    2026: ["AMG GLE53 3.0L Turbo"]
                }
            },

            Audi: {
                A4: {
                    2024: ["2.0L TFSI"],
                    2025: ["2.0L TFSI"],
                    2026: ["S4 3.0L TFSI"]
                },
                Q5: {
                    2024: ["2.0L TFSI"],
                    2025: ["2.0L Mild Hybrid"],
                    2026: ["SQ5 3.0L TFSI"]
                },
                A6: {
                    2024: ["2.0L TFSI"],
                    2025: ["3.0L TFSI"],
                    2026: ["S6 2.9L Twin Turbo"]
                }
            }
        };

        $(".filter-vehicle").each(function () {

            const $wrap = $(this);

            const $make = $wrap.find(".field-select").eq(0);
            const $model = $wrap.find(".field-select").eq(1);
            const $year = $wrap.find(".field-select").eq(2);
            const $engine = $wrap.find(".field-select").eq(3);

            function setOptions($select, data, placeholder) {

                const $list = $select.find(".list");

                $list.html(`
                <li class="option option-all disabled">
                    ${placeholder}
                </li>
            `);

                data.forEach(item => {
                    $list.append(`<li class="option">${item}</li>`);
                });

                $select.find(".current").text(placeholder);
                $select.closest(".field-select")
                    .removeClass("is-select");
            }

            // Init
            setOptions(
                $make.find(".nice-select"),
                Object.keys(vehicleData),
                "CHOOSE MAKE"
            );

            $model.addClass("is-disable");
            $year.addClass("is-disable");
            $engine.addClass("is-disable");

            // Prevent click disabled field
            $wrap.on("click", ".field-select.is-disable", function (e) {
                e.preventDefault();
                e.stopPropagation();
            });

            // Select option
            $wrap.on("click", ".option:not(.disabled)", function () {

                const value = $(this).text().trim();
                const $select = $(this).closest(".nice-select");
                const $field = $select.closest(".field-select");

                $select.find(".current").text(value);
                $field.addClass("is-select");

                // MAKE
                if ($field[0] === $make[0]) {

                    setOptions(
                        $model.find(".nice-select"),
                        Object.keys(vehicleData[value]),
                        "Choose Model"
                    );

                    setOptions(
                        $year.find(".nice-select"),
                        [],
                        "Choose Year"
                    );

                    setOptions(
                        $engine.find(".nice-select"),
                        [],
                        "Choose Engine"
                    );

                    $model.removeClass("is-disable");
                    $year.addClass("is-disable");
                    $engine.addClass("is-disable");
                }

                // MODEL
                else if ($field[0] === $model[0]) {

                    const make = $make.find(".current").text().trim();

                    setOptions(
                        $year.find(".nice-select"),
                        Object.keys(vehicleData[make][value]),
                        "Choose Year"
                    );

                    setOptions(
                        $engine.find(".nice-select"),
                        [],
                        "Choose Engine"
                    );

                    $year.removeClass("is-disable");
                    $engine.addClass("is-disable");
                }

                // YEAR
                else if ($field[0] === $year[0]) {

                    const make = $make.find(".current").text().trim();
                    const model = $model.find(".current").text().trim();

                    setOptions(
                        $engine.find(".nice-select"),
                        vehicleData[make][model][value],
                        "Choose Engine"
                    );

                    $engine.removeClass("is-disable");
                }
            });

            // Submit
            $wrap.find(".btn-action_submit").on("click", function () {

                const fields = [
                    {
                        value: $make.find(".current").text().trim(),
                        default: "CHOOSE MAKE",
                        message: "Please select a vehicle make."
                    },
                    {
                        value: $model.find(".current").text().trim(),
                        default: "Choose Model",
                        message: "Please select a vehicle model."
                    },
                    {
                        value: $year.find(".current").text().trim(),
                        default: "Choose Year",
                        message: "Please select a vehicle year."
                    },
                    {
                        value: $engine.find(".current").text().trim(),
                        default: "Choose Engine",
                        message: "Please select an engine type."
                    }
                ];

                const invalid = fields.find(item => item.value === item.default);

                if (invalid) {
                    alert(invalid.message);
                    return;
                }

                window.location.href = "search-result.html";
            });

        });
    };

    /* Scroll Smooth
    -------------------------------------------------------------------------*/
    var scrollSmooth = () => {
        if (typeof Lenis === "undefined") return;
        if (window.lenis) return;

        const lenis = new Lenis({
            duration: 1.5,
            smoothWheel: true,
            prevent: (node) => {
                return node.closest(
                    ".modal, .offcanvas, .offcanvas-backdrop, .nice-select.open"
                );
            }
        });

        window.lenis = lenis;

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);
    };

    /* Preloader
    -------------------------------------------------------------------------*/
    function preloader() {
        setTimeout(function () {
            $("#preload").fadeOut(300, function () {
                $(this).remove();
            });
        }, 300);
    }

    // Dom Ready
    $(function () {
        headerFix();
        dropdownSelect();
        btnQuantity();
        deleteFile();
        deleteWishList();
        goTop();
        sidebarMobile();
        staggerWrap();
        clickModalSecond();
        totalPriceVariant();
        handleProgress();
        handleFooter();
        infiniteSlide();
        addWishList();
        handleSidebarFilter();
        textCopy();
        tableCompareRemove();
        handleMobileMenu();
        scrollBottomSticky();
        showPassword();
        rateClick();
        updateBundleTotal();
        swatchProduct();
        clickActive();
        writeReview();
        offcanvasQuickView();
        shopCart();
        changeImageDash();
        checkOut();
        clickScroll();
        privacy();
        filterVehicle();
        scrollSmooth()

        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", function () {
                preloader();
            });
        } else {
            preloader();
        }
    });
})(jQuery);

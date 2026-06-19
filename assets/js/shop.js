(function ($) {
    "use strict";

    /* Range Two Price
  -------------------------------------------------------------------------------------*/
    var rangeTwoPrice = function () {
        if ($("#price-value-range").length > 0) {
            var skipSlider = document.getElementById("price-value-range");
            var skipValues = [document.getElementById("price-min-value"), document.getElementById("price-max-value")];

            var min = parseInt(skipSlider.getAttribute("data-min"), 10) || 0;
            var max = parseInt(skipSlider.getAttribute("data-max"), 10) || 500;

            noUiSlider.create(skipSlider, {
                start: [min, max],
                connect: true,
                step: 1,
                range: {
                    min: min,
                    max: max,
                },
                format: {
                    from: function (value) {
                        return parseInt(value, 10);
                    },
                    to: function (value) {
                        return parseInt(value, 10);
                    },
                },
            });

            skipSlider.noUiSlider.on("update", function (val, e) {
                skipValues[e].innerText = val[e];
            });
        }
    };

    /* Filter Products
  -------------------------------------------------------------------------------------*/
    var filterProducts = function () {
        const priceSlider = document.getElementById("price-value-range");
        const minPrice = parseInt(priceSlider.dataset.min, 10) || 0;
        const maxPrice = parseInt(priceSlider.dataset.max, 10) || 500;

        const filters = {
            minPrice: minPrice,
            maxPrice: maxPrice,
            availability: [],//Radio
            size: null,//Radio
            color: [], //CheckBox
            brand: [],//CheckBox
            sale: null,//Radio
        };

        priceSlider.noUiSlider.on("update", function (values) {
            filters.minPrice = parseInt(values[0], 10);
            filters.maxPrice = parseInt(values[1], 10);

            $("#price-min-value").text(filters.minPrice);
            $("#price-max-value").text(filters.maxPrice);

            applyFilters();
            updateMetaFilter();
            updatePagination();
        });
        $('input[name="availability"]').on("change", function () {
            filters.availability = $('input[name="availability"]:checked')
                .map(function () {
                    return $(this).attr("id") === "inStock"
                        ? "In Stock"
                        : "Out Stock";
                }).get();
            applyFilters();
            updateMetaFilter();
            updatePagination();
            scrollToShop();
        });
        $('input[name="size"]').on("change", function () {
            const sizeId = $(this).attr("id");
            const label = $(`label[for="${sizeId}"]`);
            filters.size = label.find(".size-text").text().trim();
            applyFilters();
            updateMetaFilter();
            updatePagination();
            scrollToShop();
        });
        $('input[name="color"]').on("change", function () {
            filters.color = $('input[name="color"]:checked')
                .map(function () {
                    const colorId = $(this).attr("id");
                    return $(`label[for="${colorId}"]`).data("color-text");
                })
                .get();
            applyFilters();
            updateMetaFilter();
            updatePagination();
            scrollToShop();
        });
        $('input[name="brand"]').on("change", function () {
            // const brandId = $(this).attr("id");
            // const label = $(`label[for="${brandId}"]`);
            // filters.brand = label.find(".brand-text").text().trim();
            filters.brand = $('input[name="brand"]:checked')
                .map(function () {
                    const brandId = $(this).attr("id");
                    return $(`label[for="${brandId}"]`).find(".brand-text").text().trim();
                })
                .get();

            applyFilters();
            updateMetaFilter();
            updatePagination();
            scrollToShop();
        });
        $('input[name="sale"]').on("change", function () {
            const saleId = $(this).attr("id");
            const label = $(`label[for="${saleId}"]`);
            filters.sale = $(this).is(":checked")
                ? label.data("text-sale")
                : null;

            applyFilters();
            updateMetaFilter();
            updatePagination();
        });
        function updatePagination() {
            if ($(".meta-filter-shop").hasClass("active") == true) {
                $("#listLayout .wd-full").css("display", "none");
                $("#gridLayout .wd-full").css("display", "none");
                $("#listLayout .not-filter").css("display", "none");
                $("#gridLayout .not-filter").css("display", "none");
            }
        }
        function updateMetaFilter() {
            const appliedFilters = $("#applied-filters");
            const metaFilterShop = $(".meta-filter-shop");
            appliedFilters.empty();

            if (filters.availability.length) {
                filters.availability.forEach((status) => {
                    appliedFilters.append(
                        `<span class="filter-tag remove-tag"
                data-filter="availability"
                data-value="${status}">
                <span class="icon icon-Close"></span>
                Availability: ${status}
            </span>`
                    );
                });
            }
            if (filters.minPrice > minPrice || filters.maxPrice < maxPrice) {
                appliedFilters.append(
                    `<span class="filter-tag remove-tag" data-filter="price"><span class="icon icon-Close"></span> Price: $${filters.minPrice} - $${filters.maxPrice}</span>`
                );
            }
            if (filters.size) {
                appliedFilters.append(
                    `<span class="filter-tag remove-tag " data-filter="size"><span class="icon icon-Close"></span> Size: ${filters.size}</span>`
                );
            }
            if (filters.color.length) {
                filters.color.forEach((color) => {
                    appliedFilters.append(
                        `<span class="filter-tag remove-tag" data-filter="color" data-value="${color}">
                <span class="icon icon-Close"></span>
                Color: ${color}
            </span>`
                    );
                });
            }
            if (filters.brand.length) {
                filters.brand.forEach((brand) => {
                    appliedFilters.append(
                        `<span class="filter-tag remove-tag" data-filter="brand" data-value="${brand}"><span class="icon icon-Close"></span>Brand: ${brand}</span>`
                    );
                });
            }
            if (filters.sale) {
                appliedFilters.append(
                    `<span class="filter-tag remove-tag " data-filter="sale"><span class="icon icon-Close"></span>${filters.sale}</span>`
                );
            }
            const hasFiltersApplied = appliedFilters.children().length > 0;
            metaFilterShop.toggle(hasFiltersApplied);
            metaFilterShop.toggleClass("active", hasFiltersApplied);
            $("#remove-all").toggle(hasFiltersApplied);
            if ($(".meta-filter-shop").hasClass("active") == false) {
                limitLayout();
            }


            let filterCount = 0;

            filterCount += filters.availability.length;
            if (filters.size) filterCount++;
            if (filters.sale) filterCount++;

            filterCount += filters.brand.length;
            filterCount += filters.color.length;

            if (
                filters.minPrice > minPrice ||
                filters.maxPrice < maxPrice
            ) {
                filterCount++;
            }

            $(".count-filter")
                .text(`(${filterCount})`)
                .toggle(filterCount > 0);
        }

        $("#applied-filters").on("click", ".remove-tag", function () {
            const filterType = $(this).data("filter");
            const filterValue = $(this).data("value");

            if (filterType === "price") {
                filters.minPrice = minPrice;
                filters.maxPrice = maxPrice;
                priceSlider.noUiSlider.set([minPrice, maxPrice]);
            }
            if (filterType === "availability") {

                filters.availability = filters.availability.filter(
                    item => item !== filterValue
                );

                $('input[name="availability"]').each(function () {
                    const status = $(this).attr("id") === "inStock"
                        ? "In Stock"
                        : "Out Stock";

                    if (status === filterValue) {
                        $(this).prop("checked", false);
                    }
                });
            }
            if (filterType === "size") {
                filters.size = null;
                $('input[name="size"]').prop("checked", false);
            }
            if (filterType === "color") {
                filters.color = filters.color.filter(color => color !== filterValue);

                $('input[name="color"]').each(function () {
                    const colorId = $(this).attr("id");
                    const colorText = $(`label[for="${colorId}"]`).data("color-text");

                    if (colorText === filterValue) {
                        $(this).prop("checked", false);
                    }
                });
            }
            if (filterType === "brand") {
                filters.brand = filters.brand.filter(
                    brand => brand !== filterValue
                );

                $('input[name="brand"]').each(function () {
                    const brandId = $(this).attr("id");

                    const brandText = $(`label[for="${brandId}"]`)
                        .find(".brand-text")
                        .text()
                        .trim();

                    if (brandText === filterValue) {
                        $(this).prop("checked", false);
                    }
                });
            }
            if (filterType === "sale") {
                filters.sale = null;
                $('input[name="sale"]').prop("checked", false);
            }
            applyFilters();
            updateMetaFilter();
        });

        function resetAllFilters() {
            filters.minPrice = minPrice;
            filters.maxPrice = maxPrice;
            filters.availability = [];
            filters.size = null;
            filters.color = [];
            filters.brand = [];
            filters.sale = null;

            priceSlider.noUiSlider.set([minPrice, maxPrice]);
            $('input[name="availability"]').prop("checked", false);
            $('input[name="size"]').prop("checked", false);
            $('input[name="color"]').prop("checked", false);
            $('input[name="brand"]').prop("checked", false);
            $('input[name="sale"]').prop("checked", false);
            applyFilters();
            updateMetaFilter();
        }

        $("#remove-all,#reset-filter,.remove-all-filters").on("click", function () {
            resetAllFilters();
            limitLayout();
        });

        $(".reset-price").on("click", function () {
            filters.minPrice = minPrice;
            filters.maxPrice = maxPrice;
            priceSlider.noUiSlider.set([minPrice, maxPrice]);
            applyFilters();
            updateMetaFilter();
        });

        function applyFilters() {
            let visibleProductCountGrid = 0;
            let visibleProductCountList = 0;
            $(".wrapper-shop > .not-filter").show();

            $(".wrapper-shop .card-product").each(function () {
                const product = $(this);
                let showProduct = true;

                const priceText = product.find(".price-new").text().replace("$", "");
                const price = parseFloat(priceText);

                if (price < filters.minPrice || price > filters.maxPrice) {
                    showProduct = false;
                }
                if (filters.availability.length) {
                    const availabilityStatus = product.data("availability");

                    if (!filters.availability.includes(availabilityStatus)) {
                        showProduct = false;
                    }
                }
                if (filters.size) {
                    const productSizes = product.find(".product-size_list .size-item")
                        .map(function () {
                            return $(this).text().trim();
                        })
                        .get();

                    if (!productSizes.includes(filters.size)) {
                        showProduct = false;
                    }
                }
                if (filters.color.length) {
                    const productColors = product.find(".color-swatch")
                        .map(function () {
                            return $(this).text().trim();
                        })
                        .get();

                    const hasColor = filters.color.some(color =>
                        productColors.includes(color)
                    );

                    if (!hasColor) {
                        showProduct = false;
                    }
                }
                if (filters.brand.length) {
                    const brand = product.data("brand");

                    if (!filters.brand.includes(brand)) {
                        showProduct = false;
                    }
                }
                if (filters.sale) {
                    const sale = product.data("sale");
                    if (sale !== filters.sale) {
                        showProduct = false;
                    }
                }

                product.toggle(showProduct);

                if (showProduct) {
                    if (product.hasClass("grid")) {
                        visibleProductCountGrid++;
                    } else if (product.hasClass("product-style_list")) {
                        visibleProductCountList++;
                    }
                }
            });

            const allProduct = $(".wrapper-shop .card-product").length;
            $("#product-count-grid").html(
                `Showing <span class="count">${visibleProductCountGrid}</span> of ${allProduct} ${visibleProductCountGrid === 1 ? "products:" : "products:"}`
            );

            $("#product-count-list").html(
                `Showing <span class="count">${visibleProductCountList}</span> of  ${allProduct} ${visibleProductCountList === 1 ? "products:" : "products:"}`
            );
        }
    };

    /* Filter Sort
    -------------------------------------------------------------------------------------*/
    var filterSort = function () {
        let isListActive = $(".sw-layout-list").hasClass("active");
        let originalProductsList = $("#listLayout .card-product").clone();
        let originalProductsGrid = $("#gridLayout .card-product").clone();
        let paginationList = $("#listLayout .wd-full").clone();
        let paginationGrid = $("#gridLayout .wd-full").clone();

        $(".select-item").on("click", function () {
            const sortValue = $(this).data("sort-value");
            $(".select-item").removeClass("active");
            $(this).addClass("active");
            $(".text-sort-value").text($(this).find(".text-value-item").text());

            applyFilter(sortValue, isListActive);
            $("#listLayout .wd-full").remove();
            $("#gridLayout .wd-full").remove();

            if ($(".meta-filter-shop").hasClass("active")) {
                $("#listLayout").append(paginationList.clone().css("display", "none"));
                $("#gridLayout").append(paginationGrid.clone().css("display", "none"));
            } else {
                $("#listLayout").append(paginationList.clone().css("display", "flex"));
                $("#gridLayout").append(paginationGrid.clone().css("display", "flex"));
            }

            if (!$(".meta-filter-shop").hasClass("active")) {
                limitLayout();
            }
        });

        $(".tf-view-layout-switch").on("click", function () {
            const layout = $(this).data("value-layout");

            if (layout === "list") {
                isListActive = true;
                $("#gridLayout").hide();
                $("#listLayout").show();
            } else {
                isListActive = false;
                $("#listLayout").hide();
                setGridLayout(layout);
            }
        });

        function applyFilter(sortValue, isListActive) {
            let products;

            if (isListActive) {
                products = $("#listLayout .card-product");
            } else {
                products = $("#gridLayout .card-product");
            }

            if (sortValue === "best-selling") {
                if (isListActive) {
                    $("#listLayout").empty().append(originalProductsList.clone());
                } else {
                    $("#gridLayout").empty().append(originalProductsGrid.clone());
                }
                bindProductEvents();
                limitLayout();
                return;
            }

            if (sortValue === "price-low-high") {
                products.sort(
                    (a, b) =>
                        parseFloat($(a).find(".price-new").text().replace("$", "")) - parseFloat($(b).find(".price-new").text().replace("$", ""))
                );
            } else if (sortValue === "price-high-low") {
                products.sort(
                    (a, b) =>
                        parseFloat($(b).find(".price-new").text().replace("$", "")) - parseFloat($(a).find(".price-new").text().replace("$", ""))
                );
            } else if (sortValue === "a-z") {
                products.sort((a, b) => $(a).find(".name-product").text().localeCompare($(b).find(".name-product").text()));
            } else if (sortValue === "z-a") {
                products.sort((a, b) => $(b).find(".name-product").text().localeCompare($(a).find(".name-product").text()));
            }

            if (isListActive) {
                $("#listLayout").empty().append(products);
            } else {
                $("#gridLayout").empty().append(products);
            }

            bindProductEvents();
        }

        function setGridLayout(layoutClass) {
            $("#gridLayout").show().removeClass().addClass(`wrapper-shop  tf-grid-layout ${layoutClass}`);
            $(".tf-view-layout-switch").removeClass("active");
            $(`.tf-view-layout-switch[data-value-layout="${layoutClass}"]`).addClass("active");
        }
        function bindProductEvents() {
            if ($(".card-product").length > 0) {
                $(".color-swatch").on("click, mouseover", function () {
                    var swatchColor = $(this).find("img").attr("src");
                    var imgProduct = $(this).closest(".card-product").find(".img-product");
                    imgProduct.attr("src", swatchColor);
                    $(this).closest(".card-product").find(".color-swatch.active").removeClass("active");
                    $(this).addClass("active");
                });
            }
            $(".size-box").on("click", ".size-item", function () {
                $(this).closest(".size-box").find(".size-item").removeClass("active");
                $(this).addClass("active");
            });
        }
        bindProductEvents();
    };

    /* Switch Layout 
    -------------------------------------------------------------------------------------*/
    var swLayoutShop = function () {
        let isListActive = $(".sw-layout-list").hasClass("active");
        let userSelectedLayout = null;

        function hasValidLayout() {
            return (
                $("#gridLayout").hasClass("tf-col-1") ||
                $("#gridLayout").hasClass("tf-col-2") ||
                $("#gridLayout").hasClass("tf-col-3") ||
                $("#gridLayout").hasClass("tf-col-4") ||
                $("#gridLayout").hasClass("tf-col-5") ||
                $("#gridLayout").hasClass("tf-col-6") ||
                $("#gridLayout").hasClass("tf-col-7")
            );
        }

        function updateLayoutDisplay() {
            const windowWidth = $(window).width();
            const currentLayout = $("#gridLayout").attr("class");

            if (!hasValidLayout()) {
                console.warn("Page does not contain a valid layout (2-7 columns), skipping layout adjustments.");
                return;
            }

            if (isListActive) {
                $("#gridLayout").hide();
                $("#listLayout").show();
                $(".wrapper-control-shop").addClass("listLayout-wrapper").removeClass("gridLayout-wrapper");
                return;
            }

            if (userSelectedLayout) {
                if (windowWidth <= 767) {
                    setGridLayout("tf-col-2");
                } else if (windowWidth <= 1200 && userSelectedLayout !== "tf-col-2") {
                    setGridLayout("tf-col-3");
                } else if (
                    windowWidth <= 1400 &&
                    (userSelectedLayout === "tf-col-5" || userSelectedLayout === "tf-col-6" || userSelectedLayout === "tf-col-7")
                ) {
                    setGridLayout("tf-col-4");
                } else {
                    setGridLayout(userSelectedLayout);
                }
                return;
            }
            if (windowWidth <= 767) {
                if (!currentLayout.includes("tf-col-2")) {
                    setGridLayout("tf-col-2");
                }
            } else if (windowWidth <= 1200) {
                if (!currentLayout.includes("tf-col-3")) {
                    setGridLayout("tf-col-3");
                }
            } else if (windowWidth <= 1401) {
                if (currentLayout.includes("tf-col-5") || currentLayout.includes("tf-col-6") || currentLayout.includes("tf-col-7")) {
                    setGridLayout("tf-col-4");
                }
            } else {
                $("#listLayout").hide();
                $("#gridLayout").show();
                $(".wrapper-control-shop").addClass("gridLayout-wrapper").removeClass("listLayout-wrapper");
            }
        }

        function setGridLayout(layoutClass) {
            $("#listLayout").hide();
            $("#gridLayout").show().removeClass().addClass(`wrapper-shop layout-prd_2row tf-grid-layout ${layoutClass}`);
            $(".tf-view-layout-switch").removeClass("active");
            $(`.tf-view-layout-switch[data-value-layout="${layoutClass}"]`).addClass("active");
            $(".wrapper-control-shop").addClass("gridLayout-wrapper").removeClass("listLayout-wrapper");
            isListActive = false;

            if (layoutClass === "tf-col-4") {
                $("#gridLayout .not-filter").css("display", "block");
            } else {
                $("#gridLayout .not-filter").hide();
            }
        }

        $(document).ready(function () {
            if (isListActive) {
                $("#gridLayout").hide();
                $("#listLayout").show();
                $(".wrapper-control-shop").addClass("listLayout-wrapper").removeClass("gridLayout-wrapper");
            } else {
                $("#listLayout").hide();
                $("#gridLayout").show();
                updateLayoutDisplay();
            }
        });

        $(window).on("resize", () => {
            updateLayoutDisplay();

            if ($(".meta-filter-shop").hasClass("active") == false) {
                limitLayout();
            }
        });

        $(".tf-view-layout-switch").on("click", function () {
            const layout = $(this).data("value-layout");
            $(".tf-view-layout-switch").removeClass("active");
            $(this).addClass("active");
            $(".wrapper-control-shop").addClass("loading-shop");
            setTimeout(() => {
                $(".wrapper-control-shop").removeClass("loading-shop");
                if (isListActive) {
                    $("#gridLayout").css("display", "none");
                    $("#listLayout").css("display", "");
                } else {
                    $("#listLayout").css("display", "none");
                    $("#gridLayout").css("display", "");
                    if ($(".meta-filter-shop").hasClass("active") == false) {
                        limitLayout();
                    }
                }
            }, 500);

            if (layout === "list") {
                isListActive = true;
                userSelectedLayout = null;
                $("#gridLayout").hide();
                $("#listLayout").show();
                $(".wrapper-control-shop").addClass("listLayout-wrapper").removeClass("gridLayout-wrapper");
            } else {
                userSelectedLayout = layout;
                setGridLayout(layout);
            }
        });
    };

    /* Loading product 
    -------------------------------------------------------------------------------------*/
    var loadProduct = function () {
        const gridInitialItems = 8;
        const listInitialItems = 4;
        const gridItemsPerPage = 4;
        const listItemsPerPage = 2;

        let listItemsDisplayed = listInitialItems;
        let gridItemsDisplayed = gridInitialItems;
        let scrollTimeout;

        function hideExtraItems(layout, itemsDisplayed) {
            layout.find(".loadItem").each(function (index) {
                if (index >= itemsDisplayed) {
                    $(this).addClass("hidden");
                }
            });
            if (layout.is("#listLayout")) updateLastVisible(layout);
        }

        function showMoreItems(layout, itemsPerPage, itemsDisplayed) {
            const hiddenItems = layout.find(".loadItem.hidden");

            setTimeout(function () {
                hiddenItems.slice(0, itemsPerPage).removeClass("hidden");
                if (layout.is("#listLayout")) updateLastVisible(layout);
                checkLoadMoreButton(layout);
            }, 600);

            return itemsDisplayed + itemsPerPage;
        }

        function updateLastVisible(layout) {
            layout.find(".loadItem").removeClass("last-visible");
            layout.find(".loadItem").not(".hidden").last().addClass("last-visible");
        }
        function checkLoadMoreButton(layout) {
            if (layout.find(".loadItem.hidden").length === 0) {
                if (layout.is("#listLayout")) {
                    $("#loadMoreListBtn").hide();
                    $("#infiniteScrollList").hide();
                } else if (layout.is("#gridLayout")) {
                    $("#loadMoreGridBtn").hide();
                    $("#infiniteScrollGrid").hide();
                }
            }
        }

        hideExtraItems($("#listLayout"), listItemsDisplayed);
        hideExtraItems($("#gridLayout"), gridItemsDisplayed);

        $("#loadMoreListBtn").on("click", function () {
            listItemsDisplayed = showMoreItems($("#listLayout"), listItemsPerPage, listItemsDisplayed);
        });

        $("#loadMoreGridBtn").on("click", function () {
            gridItemsDisplayed = showMoreItems($("#gridLayout"), gridItemsPerPage, gridItemsDisplayed);
        });

        function onScroll() {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(function () {
                const infiniteScrollList = $("#infiniteScrollList");
                const infiniteScrollGrid = $("#infiniteScrollGrid");

                if (infiniteScrollList.is(":visible") && isElementInViewport(infiniteScrollList)) {
                    listItemsDisplayed = showMoreItems($("#listLayout"), listItemsPerPage, listItemsDisplayed);
                }

                if (infiniteScrollGrid.is(":visible") && isElementInViewport(infiniteScrollGrid)) {
                    gridItemsDisplayed = showMoreItems($("#gridLayout"), gridItemsPerPage, gridItemsDisplayed);
                }
            }, 300);
        }
        function isElementInViewport(el) {
            const rect = el[0].getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        }
        $(window).on("scroll", onScroll);
    };

    /* Handle Dropdown Filter 
    -------------------------------------------------------------------------------------*/
    var handleDropdownFilter = function () {
        if (".wrapper-filter-dropdown".length > 0) {
            $(".btn-filterDropdown").click(function (event) {
                event.stopPropagation();
                $(".filter-drawer-wrap").toggleClass("show");
                $(this).toggleClass("active");
                var icon = $(this).find(".icon");
                if ($(this).hasClass("active")) {
                    icon.removeClass("icon-filter").addClass("icon-X2");
                } else {
                    icon.removeClass("icon-X2").addClass("icon-filter");
                }
                if ($(window).width() <= 1199) {
                    $(".overlay-filter").addClass("show");
                }
            });
            $(document).click(function (event) {
                if (!$(event.target).closest(".wrapper-filter-dropdown").length) {
                    $(".filter-drawer-wrap").removeClass("show");
                    $(".btn-filterDropdown").removeClass("active");
                    $(".btn-filterDropdown .icon").removeClass("icon-X2").addClass("icon-filter");
                }
            });
            $(".close-filter ,.overlay-filter").click(function () {
                $(".filter-drawer-wrap").removeClass("show");
                $(".btn-filterDropdown").removeClass("active");
                $(".btn-filterDropdown .icon").removeClass("icon-X2").addClass("icon-filter");
                $(".overlay-filter").removeClass("show");
            });
        }
    };

    /* Limit Layout
    -------------------------------------------------------------------------------------*/
    function limitLayout() {
        const $gridLayout = $("#gridLayout");
        const $listLayout = $("#listLayout");
        const gridItems = $("#gridLayout .card-product");
        const listItems = $("#listLayout .card-product");
        const layoutClassGrid = $gridLayout.attr("class") || "";
        const $btn = $("#loadMoreBtn");
        const $btnList = $("#loadMoreBtnList");

        let maxItems = $gridLayout.data("loaded-items") || 0;
        let initItem = 0;
        let maxItemList = $listLayout.data("loaded-items") || 5;

        let defaultItems = 0;

        if (layoutClassGrid.includes("tf-grid-1")) {
            defaultItems = 3;
            initItem = 1;
        } else if (layoutClassGrid.includes("tf-col-2")) {
            defaultItems = 8;
            initItem = 2;
        } else if (layoutClassGrid.includes("tf-col-3")) {
            defaultItems = 9;
            initItem = 3;
        } else if (layoutClassGrid.includes("tf-col-4")) {
            defaultItems = 12;
            initItem = 4;
        } else if (layoutClassGrid.includes("tf-col-5")) {
            defaultItems = 15;
            initItem = 5;
        } else if (layoutClassGrid.includes("tf-col-6")) {
            defaultItems = 18;
            initItem = 6;
        } else if (layoutClassGrid.includes("tf-col-7")) {
            defaultItems = 21;
            initItem = 7;
        }

        maxItems = Math.max(
            defaultItems,
            $gridLayout.data("loaded-items") || 0
        );

        maxItemList = Math.max(
            5,
            $listLayout.data("loaded-items") || 5
        );

        function renderGrid() {
            gridItems.each(function (index) {
                if (index < maxItems) $(this).css("display", "flex");
                else $(this).hide();
            });

            const $wdFullGrid = $gridLayout.find(".wd-full");
            if (gridItems.length <= maxItems) $wdFullGrid.hide();
            else $wdFullGrid.css("display", "flex");
        }

        function renderList() {
            listItems.each(function (index) {
                if (index < maxItemList) $(this).css("display", "flex");
                else $(this).hide();
            });

            const $wdFullList = $listLayout.find(".wd-full");
            if (listItems.length <= maxItemList) $wdFullList.hide();
            else $wdFullList.css("display", "flex");

        }

        function isElementAtHalfViewport($el) {
            if (!$el.length || !$el.is(":visible")) return false;

            const rect = $el[0].getBoundingClientRect();
            const vh = window.innerHeight || document.documentElement.clientHeight;

            return rect.top <= vh * 0.95;
        }


        let isLoading = false;
        let isLoadingList = false;

        function loadMore() {
            if (isLoading) return;
            if (gridItems.length <= maxItems) return;

            isLoading = true;
            $btn.addClass("loading").prop("disabled", true);

            setTimeout(function () {
                maxItems += initItem;

                $gridLayout.data("loaded-items", maxItems);

                renderGrid();

                isLoading = false;
                $btn.removeClass("loading").prop("disabled", false);

                if ($btn.hasClass("infinite-scroll") && gridItems.length > maxItems) {
                    if (isElementAtHalfViewport($btn)) {
                        loadMore();
                    }

                }
            }, 500);
        }
        function loadMoreList() {
            if (isLoadingList) return;
            if (listItems.length <= maxItemList) return;

            isLoadingList = true;
            $btnList.addClass("loading").prop("disabled", true);

            setTimeout(function () {
                maxItemList += 3;

                $listLayout.data("loaded-items", maxItemList);

                renderList();

                isLoadingList = false;
                $btnList.removeClass("loading").prop("disabled", false);

                if ($btnList.hasClass("infinite-scroll") && listItems.length > maxItemList) {
                    if (isElementAtHalfViewport($btnList)) {
                        loadMoreList();
                    }
                }
            }, 500);
        }

        renderGrid();
        renderList();

        $gridLayout.data("loaded-items", maxItems);
        $listLayout.data("loaded-items", maxItemList);

        $btn.off("click.limitLayout").on("click.limitLayout", function () {
            loadMore();
        });
        $btnList.off("click.limitLayout").on("click.limitLayout", function () {
            loadMoreList();
        });
        $(window).off("scroll.limitLayout").on("scroll.limitLayout", function () {

            // Grid
            if (
                $btn.hasClass("infinite-scroll") &&
                $gridLayout.is(":visible") &&
                isElementAtHalfViewport($btn)
            ) {
                loadMore();
            }

            // List
            if (
                $btnList.hasClass("infinite-scroll") &&
                $listLayout.is(":visible") &&
                isElementAtHalfViewport($btnList)
            ) {
                loadMoreList();
            }
        });

        if ($btn.hasClass("infinite-scroll") || $btnList.hasClass("infinite-scroll")) {
            $(window).trigger("scroll.limitLayout");
        }
    }


    var scrollToShop = () => {
        const $target = $(".wrapper-control-shop");

        if (!$target.length) return;

        const targetTop = $target.offset().top;
        const viewportOffset = window.innerHeight * 0.3;

        $("html, body").animate({
            scrollTop: targetTop - viewportOffset
        }, 100);
    }

    $(function () {
        rangeTwoPrice();
        filterProducts();
        filterSort();
        loadProduct();
        handleDropdownFilter();
        swLayoutShop();
        limitLayout();
    });
})(jQuery);

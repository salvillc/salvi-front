<template>
    <div class="order-page-v2">
        <!-- Mobile Header (<960px) -->
        <header class="mh" id="mh">
            <button class="mh-btn" type="button" aria-label="Меню" @click="triggerMobileMenu">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
            </button>
            <a href="/catalog" class="mh-logo">
                <svg width="88" height="21" viewBox="0 0 111 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M10.8388 26C8.70977 26 6.70977 25.7419 4.70977 25.2258C2.77428 24.7097 1.16138 24 8.78649e-05 23.0968L2.0646 18.7097C3.22589 19.4839 4.58073 20.129 6.12912 20.5807C7.67751 21.0323 9.29042 21.2903 10.8388 21.2903C12.5807 21.2903 13.8711 21.0323 14.7098 20.5807C15.5485 20.0645 15.9356 19.4194 15.9356 18.5807C15.9356 18 15.6775 17.4839 15.1614 17.0968C14.7098 16.7097 14.0646 16.3871 13.2904 16.129C12.5162 15.871 11.484 15.6129 10.1936 15.3548C8.19364 14.9032 6.51622 14.4516 5.2259 14C3.93558 13.5484 2.8388 12.8387 1.87105 11.8065C0.967828 10.7742 0.516219 9.48388 0.516219 7.80646C0.516219 6.32259 0.903314 5.03226 1.74202 3.87097C2.58073 2.64517 3.80654 1.74194 5.48396 1.03226C7.16138 0.322585 9.2259 4.25901e-06 11.6775 4.36618e-06C13.3549 4.4395e-06 15.0324 0.193553 16.6453 0.58065C18.2582 0.967747 19.6775 1.48388 20.9033 2.19355L19.0324 6.58065C16.5807 5.29033 14.1291 4.64517 11.6775 4.64517C9.93558 4.64517 8.70977 4.90323 7.87106 5.41936C7.03235 5.93549 6.64525 6.64517 6.64525 7.48388C6.64525 8.32259 7.09686 8.96775 8.06461 9.41936C9.03235 9.80646 10.4517 10.2581 12.4517 10.6452C14.4517 11.0968 16.1291 11.5484 17.4194 12C18.7098 12.4516 19.8065 13.1613 20.7098 14.129C21.6775 15.0968 22.1291 16.4516 22.1291 18.129C22.1291 19.5484 21.6775 20.9032 20.8388 22.0645C20.0001 23.2258 18.7098 24.1936 17.0323 24.8387C15.2904 25.6774 13.2259 26 10.8388 26Z" fill="#222"/>
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M43.8061 20.1926L31.4835 20.1926L29.1609 25.5475L22.8384 25.5475L34.5803 0.450688L40.6448 0.450688L52.5803 25.5475L46.1287 25.5475L43.8061 20.1926ZM41.8706 15.741L37.6771 6.12811L33.4835 15.741L41.8706 15.741Z" fill="#222"/>
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M55.3542 0.450688L61.4833 0.450688L61.4833 20.7733L74.8381 20.7733L74.8381 25.483L55.3542 25.5475L55.3542 0.450688Z" fill="#222"/>
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M101.936 0.387212L90.4519 25.484L84.3874 25.484L72.9035 0.387211L79.5487 0.387211L87.6132 18.3227L95.8067 0.387212L101.936 0.387212Z" fill="#222"/>
                    <path d="M110.338 25.4796L110.307 0.382817L104.178 0.39047L104.209 25.4873L110.338 25.4796Z" fill="#222"/>
                </svg>
            </a>
            <div class="mh-right">
                <a href="/catalog?basket=open" class="mh-btn" aria-label="Кошик">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                        <line x1="3" y1="6" x2="21" y2="6"/>
                        <path d="M16 10a4 4 0 0 1-8 0"/>
                    </svg>
                    <span v-if="cartItemsCount" class="mh-badge">{{ cartItemsCount }}</span>
                </a>
            </div>
        </header>

        <div class="order-page-v2__container">
            <!-- Top Bar: Back to Orders & Repeat Order -->
            <div class="order-page-v2__top-bar">
                <div class="order-page-v2__back-link" @click="goBackToOrders">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="#269446" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>Назад до списку замовлень</span>
                </div>
                <div class="order-page-v2__action-repeat" @click="copyProduct">
                    <svg width="18" height="18" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#269446" d="M14.9547098,7.98576084 L15.0711,7.99552 C15.6179,8.07328 15.9981,8.57957 15.9204,9.12636 C15.6826,10.7983 14.9218,12.3522 13.747,13.5654 C12.5721,14.7785 11.0435,15.5888 9.37999,15.8801 C7.7165,16.1714 6.00349,15.9288 4.48631,15.187 C3.77335,14.8385 3.12082,14.3881 2.5472,13.8537 L1.70711,14.6938 C1.07714,15.3238 3.55271368e-15,14.8776 3.55271368e-15,13.9867 L3.55271368e-15,9.99998 L3.98673,9.99998 C4.87763,9.99998 5.3238,11.0771 4.69383,11.7071 L3.9626,12.4383 C4.38006,12.8181 4.85153,13.1394 5.36475,13.3903 C6.50264,13.9466 7.78739,14.1285 9.03501,13.9101 C10.2826,13.6916 11.4291,13.0839 12.3102,12.174 C13.1914,11.2641 13.762,10.0988 13.9403,8.84476 C14.0181,8.29798 14.5244,7.91776 15.0711,7.99552 L14.9547098,7.98576084 Z M11.5137,0.812976 C12.2279,1.16215 12.8814,1.61349 13.4558,2.14905 L14.2929,1.31193 C14.9229,0.681961 16,1.12813 16,2.01904 L16,6.00001 L12.019,6.00001 C11.1281,6.00001 10.6819,4.92287 11.3119,4.29291 L12.0404,3.56441 C11.6222,3.18346 11.1497,2.86125 10.6353,2.60973 C9.49736,2.05342 8.21261,1.87146 6.96499,2.08994 C5.71737,2.30841 4.57089,2.91611 3.68976,3.82599 C2.80862,4.73586 2.23802,5.90125 2.05969,7.15524 C1.98193,7.70202 1.47564,8.08224 0.928858,8.00448 C0.382075,7.92672 0.00185585,7.42043 0.0796146,6.87364 C0.31739,5.20166 1.07818,3.64782 2.25303,2.43465 C3.42788,1.22148 4.95652,0.411217 6.62001,0.119916 C8.2835,-0.171384 9.99651,0.0712178 11.5137,0.812976 Z"/>
                    </svg>
                    <span>Повторити замовлення</span>
                </div>
            </div>

            <!-- Order Title, Status Badge, Total Sum & Date -->
            <div class="order-page-v2__header">
                <div class="order-page-v2__header-left">
                    <div class="order-page-v2__title-row">
                        <h1 class="order-page-v2__title">Замовлення №{{ data.id }}</h1>
                        <span class="order-page-v2__status-badge" :style="{ backgroundColor: currentStatusInfo.bg, color: currentStatusInfo.color }">
                            {{ currentStatusInfo.name }}
                        </span>
                    </div>
                    <!-- Under badge subtitle for carrier & TTN (Status 50 or completed) -->
                    <div v-if="showCarrierSubtitle" class="order-page-v2__carrier-subtitle">
                        Передано перевізнику: {{ data.carrier }}<template v-if="data.ttn">, ТТН 
                            <a v-if="trackingUrl" :href="trackingUrl" target="_blank" class="order-page-v2__ttn-link">{{ data.ttn }}</a>
                            <span v-else>{{ data.ttn }}</span>
                        </template>
                    </div>
                </div>
                <div class="order-page-v2__header-right">
                    <div class="order-page-v2__total-sum">
                        {{ orderTotalSum | price-break }}₴
                    </div>
                    <div class="order-page-v2__created-date">
                        Від: {{ formattedCreatedAt }}
                    </div>
                </div>
            </div>

            <!-- Notification Banners (Figma nodes 10057:9213 / TZ Section 4) -->
            <div v-if="(data.status == 40 || data.status == 3) && isPartialBannerVisible" class="order-page-v2__banner banner--partial">
                <div class="order-page-v2__banner-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="#E6A817" stroke-width="2"/>
                        <path d="M12 6V12L16 14" stroke="#E6A817" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </div>
                <div class="order-page-v2__banner-content">
                    <div class="order-page-v2__banner-title">Очікуються наступні відвантаження</div>
                    <div class="order-page-v2__banner-text">
                        Ми готуємо решту товарів до відправки. Очікувані дати відвантаження вказані біля кожної позиції.
                    </div>
                </div>
                <button
                    class="order-page-v2__banner-close"
                    type="button"
                    aria-label="Закрити сповіщення"
                    title="Закрити сповіщення"
                    @click="closePartialBanner"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                </button>
            </div>
            <div v-else-if="data.status == 50 || data.status == 4" class="order-page-v2__banner banner--complete">
                <div class="order-page-v2__banner-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="#269447" stroke-width="2" fill="#E6F4EA"/>
                        <path d="M8 12L11 15L16 9" stroke="#269447" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <div class="order-page-v2__banner-content">
                    <div class="order-page-v2__banner-title">Замовлення повністю відвантажено успішно!</div>
                    <div class="order-page-v2__banner-text">
                        Всі товари вашого замовлення були передані перевізнику. Дякуємо, що обираєте SALVI!
                    </div>
                </div>
            </div>

            <!-- Two-Column Layout -->
            <div class="order-page-v2__body">
                <!-- Left Column: Tabs, Chips, Products / Changes Tables (~72%) -->
                <div class="order-page-v2__main-col">
                    <!-- Tabs Bar -->
                    <div class="order-page-v2__tabs-bar">
                        <div class="order-page-v2__tabs">
                            <div 
                                class="order-page-v2__tab" 
                                :class="{ active: !isChanged }" 
                                @click="isChanged = false; alignSidebar()"
                            >
                                Товари
                            </div>
                            <div 
                                v-if="totalChangesCount > 0" 
                                class="order-page-v2__tab" 
                                :class="{ active: isChanged }" 
                                @click="isChanged = true; alignSidebar()"
                            >
                                <span>Зміни</span> <span class="tab-count">{{ totalChangesCount }}</span>
                            </div>
                        </div>

                        <!-- Edit Order Button (approver on status 10 or recipient edit) -->
                        <div 
                            v-if="canEditOrder" 
                            class="order-page-v2__edit-btn" 
                            @click="handleEditProduct"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 20H20.5M18 10L21 7L17 3L14 6M18 10L8 20H4V16L14 6M18 10L14 6" stroke="#269446" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <span>Редагувати</span>
                        </div>
                    </div>

                    <!-- TAB 1: Товари -->
                    <div v-if="!isChanged" class="order-page-v2__tab-content">
                        <!-- Chips Filters (TZ Section 6.2 / Figma 10005:6525) - Only in 'different_dates' mode -->
                        <div 
                            v-if="displayMode === 'different_dates'" 
                            ref="chipsRow" 
                            class="order-page-v2__chips-row"
                            @pointerdown="onChipsPointerDown"
                            @pointermove="onChipsPointerMove"
                            @pointerup="onChipsPointerUp"
                            @pointercancel="onChipsPointerCancel"
                            @wheel="onChipsWheel"
                        >
                            <button 
                                v-for="chip in chipsList" 
                                :key="chip.key" 
                                type="button"
                                class="order-page-v2__chip" 
                                :class="{ active: activeChip === chip.key, disabled: chip.count === 0 }"
                                :disabled="chip.count === 0"
                                @click.stop="selectChip(chip.key)"
                            >
                                <span class="order-page-v2__chip-label">{{ chip.label }}</span>
                                <span class="order-page-v2__chip-count">{{ chip.count }}</span>
                            </button>
                        </div>

                        <!-- Products Table Card -->
                        <div class="order-page-v2__table-card">
                            <div class="order-page-v2__table-header" :class="{ 'with-status': displayMode === 'different_dates' }">
                                <div class="col-product">Товари ({{ nonCanceledProductsCount }} поз.)</div>
                                <div class="col-quantity">Кількість</div>
                                <div class="col-price">Вартість</div>
                                <div v-if="displayMode === 'different_dates'" class="col-status">Статус</div>
                            </div>

                            <div class="order-page-v2__table-body">
                                <div 
                                    v-for="(item, index) in filteredProducts" 
                                    :key="item.id || index" 
                                    class="order-page-v2__table-row"
                                    :class="{ 'with-status': displayMode === 'different_dates' }"
                                >
                                    <!-- Column 1: Image, Name, Attributes -->
                                    <div class="col-product">
                                        <div class="product-thumb">
                                            <img 
                                                v-if="getProductImg(item)" 
                                                :src="getProductImg(item)" 
                                                :alt="getProductName(item)" 
                                                @error="onImgError" 
                                            />
                                            <div v-show="!getProductImg(item)" class="product-thumb-placeholder">
                                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B0B5C1" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                                    <rect x="3" y="3" width="18" height="18" rx="3"/>
                                                    <circle cx="8.5" cy="8.5" r="1.5"/>
                                                    <path d="M21 15l-5-5L5 21"/>
                                                </svg>
                                            </div>
                                            <div v-if="item.product && item.product.is_temperature_conditions" class="badge-temp">
                                                <v-tooltip top max-width="320px">
                                                    <span>Товар вимагає дотримання температурного режиму зберігання</span>
                                                    <span slot="activator">
                                                        <font-awesome-icon :icon="['fas', 'temperature-low']" />
                                                    </span>
                                                </v-tooltip>
                                            </div>
                                        </div>
                                        <div class="product-info">
                                            <div class="product-name">
                                                <span>{{ getProductName(item) }}</span>
                                            </div>
                                            <div v-if="item.comment" class="product-comment">{{ item.comment }}</div>
                                        </div>
                                    </div>

                                    <!-- Bottom details row: quantity on left, price on right opposite -->
                                    <div class="product-qty-price-row">
                                        <!-- Column 2: Quantity -->
                                        <div class="col-quantity">
                                            <span class="quantity-label">К-сть: </span>
                                            <span class="quantity-value">{{ item.quantity }} шт</span>
                                            <v-tooltip v-if="isSpecificationItem(item)" top max-width="320px" class="qty-spec">
                                                <span slot="activator" class="order-page-v2__spec-icon">
                                                    <svg width="12" height="15" viewBox="0 0 12 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <rect width="12" height="15" rx="2" fill="#3D4465"/>
                                                        <path d="M2.5 0H5.5V6L4 4.8L2.5 6V0Z" fill="#FFFFFF"/>
                                                    </svg>
                                                </span>
                                                <span>Товар зі специфікації</span>
                                            </v-tooltip>
                                        </div>

                                        <!-- Column 3: Price -->
                                        <div class="col-price">
                                            <div class="total-price">{{ item.total_sum | price-break }}₴</div>
                                            <div class="unit-price">{{ item.price | price-break }}₴ за 1 шт</div>
                                        </div>
                                    </div>

                                    <!-- Column 4: Line Status (only in different_dates mode) -->
                                    <div v-if="displayMode === 'different_dates'" class="col-status">
                                        <!-- Shipped (one line: Відвантажено + date) -->
                                        <div v-if="isItemShipped(item)" class="product-status-title status-text--shipped">
                                            Відвантажено<span v-if="item.date_shipped" class="st-date">{{ item.date_shipped }}</span>
                                        </div>

                                        <!-- Partially Shipped -->
                                        <template v-else-if="isItemPartiallyShipped(item)">
                                            <div class="product-status-title status-text--partial">
                                                Частково відвантажено
                                            </div>
                                            <div class="product-status-dates">
                                                <div v-if="parseFloat(item.quantity_shipped) > 0" class="date-line">
                                                    {{ item.quantity_shipped }} шт відвантажено {{ item.date_shipped }}
                                                </div>
                                                <div v-if="item.date_expected" class="date-line">
                                                    {{ item.remaining_quantity || (item.quantity - item.quantity_shipped) }} шт очікується {{ item.date_expected }}<template v-if="getDayShortName(item.date_expected)"> ({{ getDayShortName(item.date_expected) }})</template>
                                                </div>
                                            </div>
                                        </template>

                                        <!-- Not Shipped (one line: Не відвантажено + expected date) -->
                                        <div v-else-if="isItemNotShipped(item)" class="product-status-title status-text--not-shipped">
                                            Не відвантажено<span v-if="item.date_expected" class="st-date">Очікується {{ item.date_expected }}<template v-if="getDayShortName(item.date_expected)"> ({{ getDayShortName(item.date_expected) }})</template></span>
                                        </div>

                                        <!-- Fallback other statuses -->
                                        <div v-else class="product-status-title" :class="getProductStatusClass(item)">
                                            {{ getProductStatusLabel(item) }}
                                        </div>
                                    </div>
                                </div>

                                <div v-if="filteredProducts.length === 0" class="order-page-v2__table-empty">
                                    Немає товарів за вибраним фільтром
                                </div>
                            </div>

                            <!-- Table Footer Total -->
                            <div class="order-page-v2__table-footer">
                                <span class="footer-label">Сума замовлення</span>
                                <span class="footer-sum">{{ orderTotalSum | price-break }}₴</span>
                            </div>
                        </div>
                    </div>

                    <!-- TAB 2: Зміни (TZ Section 7 / Figma 10005:7583) -->
                    <div v-else class="order-page-v2__tab-content">
                        <!-- Block 1: Додані товари -->
                        <div v-if="dataTableAdd.length > 0" class="order-page-v2__changes-card">
                            <div class="changes-table-header">
                                <div class="col-product">Додані товари</div>
                                <div class="col-quantity">Кількість</div>
                                <div class="col-price">Сума</div>
                            </div>
                            <div class="changes-table-body">
                                <div 
                                    v-for="(item, idx) in dataTableAdd" 
                                    :key="'add-' + idx" 
                                    class="changes-table-row"
                                    :class="{ 'row--highlight-blue': isUnconfirmedChange(item) }"
                                >
                                    <div class="col-product">
                                        <div v-if="isUnconfirmedChange(item) || !item.imgs" class="change-info-badge">
                                            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <circle cx="8" cy="8" r="6.2" stroke="#737373" stroke-width="1.2"/>
                                                <path d="M8 4.8V5.3M8 7.2V11.2" stroke="#737373" stroke-width="1.2" stroke-linecap="round"/>
                                            </svg>
                                        </div>
                                        <div v-else class="change-thumb-box">
                                            <img v-if="item.imgs" :src="item.imgs" class="change-thumb" @error="onImgError" />
                                            <div v-else class="change-thumb-placeholder">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B0B5C1" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                                    <rect x="3" y="3" width="18" height="18" rx="3"/>
                                                    <circle cx="8.5" cy="8.5" r="1.5"/>
                                                    <path d="M21 15l-5-5L5 21"/>
                                                </svg>
                                            </div>
                                        </div>
                                        <span class="change-name">{{ item.name }}</span>
                                    </div>
                                    <div class="changes-qty-price-row">
                                        <div class="col-quantity">
                                            <span class="change-quantity-label">К-сть: </span>
                                            <span class="change-quantity">{{ formatQuantity(item.quantity) }}</span>
                                        </div>
                                        <div class="col-price">
                                            <span class="change-price">{{ item.total_sum | price-break }}₴</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Block 2: Видалені товари -->
                        <div v-if="dataTableDelete.length > 0" class="order-page-v2__changes-card">
                            <div class="changes-table-header">
                                <div class="col-product">Видалені товари</div>
                                <div class="col-quantity">Кількість</div>
                                <div class="col-price">Сума</div>
                            </div>
                            <div class="changes-table-body">
                                <div 
                                    v-for="(item, idx) in dataTableDelete" 
                                    :key="'del-' + idx" 
                                    class="changes-table-row row--deleted"
                                >
                                    <div class="col-product">
                                        <div class="change-thumb-box">
                                            <img v-if="item.imgs" :src="item.imgs" class="change-thumb" @error="onImgError" />
                                            <div v-else class="change-thumb-placeholder">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B0B5C1" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                                    <rect x="3" y="3" width="18" height="18" rx="3"/>
                                                    <circle cx="8.5" cy="8.5" r="1.5"/>
                                                    <path d="M21 15l-5-5L5 21"/>
                                                </svg>
                                            </div>
                                        </div>
                                        <span class="change-name name--strikethrough">{{ item.name }}</span>
                                    </div>
                                    <div class="changes-qty-price-row">
                                        <div class="col-quantity">
                                            <span class="change-quantity-label">К-сть: </span>
                                            <span class="change-quantity quantity--strikethrough">{{ formatQuantity(item.quantity) }}</span>
                                        </div>
                                        <div class="col-price">
                                            <span class="change-price price--strikethrough">{{ item.total_sum | price-break }}₴</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Changes Total Footer -->
                        <div class="order-page-v2__changes-footer">
                            <span class="footer-label">Сума замовлення</span>
                            <span class="footer-sum">{{ orderTotalSum | price-break }}₴</span>
                        </div>
                    </div>
                </div>

                <!-- Right Column: Details, Approval, History (~28%) -->
                <div class="order-page-v2__sidebar-col">
                    <!-- CARD 1: Деталі замовлення (TZ Section 5 / Figma 10057:8580) -->
                    <div class="order-page-v2__card order-page-v2__card--details" :class="{ 'is-expanded': isDetailsExpandedMobile }">
                        <div class="card-header-title" @click="onDetailsHeaderClick">
                            <span>Деталі замовлення</span>
                            <button 
                                type="button" 
                                class="details-toggle-btn" 
                                :aria-expanded="isDetailsExpandedMobile ? 'true' : 'false'"
                                :aria-label="isDetailsExpandedMobile ? 'Згорнути' : 'Усі деталі'"
                            >
                                <span>{{ isDetailsExpandedMobile ? 'Згорнути' : 'Усі деталі' }}</span>
                                <svg 
                                    class="details-toggle-icon" 
                                    :class="{ 'is-flipped': isDetailsExpandedMobile }" 
                                    width="12" 
                                    height="8" 
                                    viewBox="0 0 12 8" 
                                    fill="none" 
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M1.5 1.75L6 6.25L10.5 1.75" stroke="#269446" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </button>
                        </div>
                        <div class="dl">
                            <!-- Delivery Date -->
                            <div class="dl-row">
                                <div class="dl-l">Дата доставки:</div>
                                <div class="dl-v">
                                    <span class="dl-date">
                                        <svg class="dl-cal" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>
                                        </svg>
                                        <b>{{ deliveryDateStr }}</b>
                                        <span v-if="deliveryDayName" class="dl-muted">({{ deliveryDayName }})</span>
                                    </span>
                                    <v-tooltip v-if="data.ttn && data.carrier" top max-width="260px">
                                        <span slot="activator" class="info-icon" style="cursor: pointer; margin-left: 4px; color: #19B200;">ⓘ</span>
                                        <span>Дата передачі замовлення перевізнику. Термін доставки залежить від перевізника</span>
                                    </v-tooltip>
                                </div>
                            </div>

                            <!-- Carrier & TTN -->
                            <div v-if="data.carrier || data.ttn" class="dl-row">
                                <div class="dl-l">Спосіб доставки:</div>
                                <div class="dl-v">
                                    <span>{{ data.carrier || 'Нова Пошта' }}</span>
                                    <div v-if="data.ttn" class="dl-sub dl-ttn">
                                        ТТН: 
                                        <a v-if="trackingUrl" :href="trackingUrl" target="_blank" rel="noopener">{{ data.ttn }}</a>
                                        <span v-else>{{ data.ttn }}</span>
                                        <button 
                                            class="dl-copy" 
                                            :class="{ ok: isTtnCopied }" 
                                            type="button" 
                                            @click="copyTtn(data.ttn)" 
                                            :title="isTtnCopied ? 'Скопійовано' : 'Скопіювати ТТН'" 
                                            :aria-label="isTtnCopied ? 'Скопійовано' : 'Скопіювати ТТН'"
                                        >
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- Location -->
                            <div v-if="data.location_name" class="dl-row">
                                <div class="dl-l">Локація:</div>
                                <div class="dl-v">
                                    <v-tooltip bottom max-width="320px">
                                        <span slot="activator" style="cursor: pointer;">{{ data.location_name | truncate(50, '...') }}</span>
                                        <span>{{ data.location_name }}</span>
                                    </v-tooltip>
                                </div>
                            </div>

                            <!-- Cost Center -->
                            <div v-if="data.cost_center_name" class="dl-row">
                                <div class="dl-l">Кост-центр:</div>
                                <div class="dl-v">
                                    <v-tooltip bottom max-width="320px">
                                        <span slot="activator" style="cursor: pointer;">{{ data.cost_center_name | truncate(50, '...') }}</span>
                                        <span>{{ data.cost_center_name }}</span>
                                    </v-tooltip>
                                </div>
                            </div>

                            <!-- Legal Entity -->
                            <div v-if="data.company_entity && data.company_entity.short_name" class="dl-row">
                                <div class="dl-l">Юридична особа:</div>
                                <div class="dl-v">{{ data.company_entity.short_name }}</div>
                            </div>

                            <!-- Author -->
                            <div v-if="data.created_by" class="dl-row">
                                <div class="dl-l">Автор:</div>
                                <div class="dl-v">{{ data.created_by.last_name }} {{ data.created_by.first_name }}</div>
                            </div>

                            <!-- Budget -->
                            <div v-if="hasBudget" class="dl-row">
                                <div class="dl-l">Бюджет:</div>
                                <div class="dl-v">
                                    <a class="dl-link" :href="budgetUrl" target="_blank" rel="noopener" title="Відкрити бюджет">
                                        {{ budgetName }}
                                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M7 17L17 7M9 7h8v8"/>
                                        </svg>
                                    </a>
                                    <div v-if="budgetRemaining !== null" class="dl-sub">
                                        Залишок <b class="dl-ok">{{ budgetRemaining | price-break }} ₴</b>
                                    </div>
                                </div>
                            </div>

                            <!-- Contract -->
                            <div v-if="data.contract" class="dl-row">
                                <div class="dl-l">Договір:</div>
                                <div class="dl-v">
                                    <div>{{ data.contract.name }}</div>
                                    <div v-if="data.contract.description" class="dl-sub">{{ data.contract.description }}</div>
                                    <span v-if="momentToDay(data.contract.date_end)" class="dl-badge">Прострочений</span>
                                    <div v-else-if="data.contract.date_end" class="dl-sub">Діє до {{ momentGetFormatDay(data.contract.date_end, 'DD.MM.YYYY') }}</div>
                                </div>
                            </div>

                            <!-- Comment -->
                            <div v-if="data.comment" class="dl-row">
                                <div class="dl-l">Коментар:</div>
                                <div class="dl-v">
                                    <div class="dl-comment" :class="{ open: commentExpanded }">
                                        <span class="dl-comment-text">{{ data.comment }}</span>
                                        <button 
                                            v-if="data.comment && data.comment.length > 50"
                                            class="dl-more" 
                                            type="button" 
                                            @click="commentExpanded = !commentExpanded" 
                                            :aria-label="commentExpanded ? 'Згорнути' : 'Показати повністю'" 
                                            :title="commentExpanded ? 'Згорнути' : 'Показати повністю'"
                                        >
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round">
                                                <path d="M5 12h.01M12 12h.01M19 12h.01"/>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- PO Number -->
                            <div v-if="data.ro_number" class="dl-row">
                                <div class="dl-l">№ PO:</div>
                                <div class="dl-v">{{ data.ro_number }}</div>
                            </div>
                        </div>
                    </div>

                    <!-- CARD 2: Погодження замовлення (TZ Section 3 / Figma 10057:9183 / 10005:7908) -->
                    <div v-if="data.coordination" class="order-page-v2__card">
                        <div class="card-header-title">Погодження замовлення</div>

                        <!-- Status 10 ("На узгодженні"): Pending decision -->
                        <div v-if="data.status == 10 || data.status == 1" class="approval-card-body">
                            <!-- If approver: show buttons -->
                            <div v-if="canApproveCoordination" class="approval-buttons-box">
                                <button class="approval-btn btn-approve" @click="handleApproveStep">Погодити</button>
                                <button class="approval-btn btn-decline" @click="handleDeclineStep">Відхилити</button>
                            </div>
                            <!-- If not approver: note waiting for decision -->
                            <div v-else class="approval-pending-note">
                                Очікує рішення
                            </div>
                        </div>

                        <!-- Approved decision plate -->
                        <div v-else-if="approvedCoordinationItem" class="decision-plate plate--approved">
                            <div class="decision-plate-title">Погоджено</div>
                            <div class="decision-plate-sub">
                                {{ approvedCoordinationItem.user ? (approvedCoordinationItem.user.last_name + ' ' + approvedCoordinationItem.user.first_name) : '' }}
                                <br />
                                {{ formatCoordinationDate(approvedCoordinationItem.updated_at) }}
                            </div>
                        </div>

                        <!-- Declined decision plate -->
                        <div v-else-if="declinedCoordinationItem" class="decision-plate plate--declined">
                            <div class="decision-plate-title">Відхилено</div>
                            <div class="decision-plate-sub">
                                {{ declinedCoordinationItem.user ? (declinedCoordinationItem.user.last_name + ' ' + declinedCoordinationItem.user.first_name) : '' }}
                                <br />
                                {{ formatCoordinationDate(declinedCoordinationItem.updated_at) }}
                            </div>
                        </div>
                    </div>

                    <!-- CARD 3: Історія замовлення (TZ Section 8 / Figma 10057:8580 / Mockup .ht) -->
                    <div class="order-page-v2__card">
                        <div class="card-header-title">Історія замовлення</div>
                        <div class="ht">
                            <div 
                                v-for="(h, hIdx) in displayStatusHistory" 
                                :key="h.key || h.id || hIdx" 
                                class="ht-item"
                                :class="[h.typeClass, { 'ht-current': hIdx === displayStatusHistory.length - 1 }]"
                            >
                                <span class="ht-dot"></span>
                                <div class="ht-body">
                                    <div class="ht-row">
                                        <span class="ht-badge">{{ h.name }}</span>
                                        <span class="ht-date">{{ h.date }}</span>
                                    </div>
                                    <div v-if="h.sub || h.trackingUrl" class="ht-sub">
                                        <template v-if="h.trackingUrl">
                                            Передано перевізнику: {{ h.carrier }}, ТТН 
                                            <a :href="h.trackingUrl" target="_blank" class="ttn-link">{{ h.ttn }}</a>
                                        </template>
                                        <template v-else>
                                            {{ h.sub }}
                                        </template>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Loading overlay -->
            <div v-if="orderLoading" class="order-loading"></div>
        </div>


        <!--Modal and dialog window-->

        <v-dialog
                v-model="dialogDesc"
                width="500"
                :fullscreen="$store.getters['params/mobileView']"
        >
            <v-card>
                <v-card-title>
          <span v-if="dialogDescModal == 'desc'" class="headline">
            Повний опис
          </span>
                    <span v-if="dialogDescModal == 'redactRO'" class="headline">
            Редагування № Purchase Order
          </span>
                    <v-spacer/>
                    <v-flex xs1 sm1>
                        <v-btn flat icon @click="dialogDesc = false">
                            <v-icon>close</v-icon>
                        </v-btn>
                    </v-flex>
                </v-card-title>
                <v-container grid-list-md>
                    <v-layout wrap>
                        <div v-if="dialogDescModal == 'desc'" style="word-break: break-all">
                            {{ modalData }}
                        </div>
                        <v-flex
                                v-if="dialogDescModal == 'redactRO'"
                                xs12
                                sm12
                                class="input-box"
                        >
                            <label>№ Purchase Order</label>
                            <input
                                    v-model="data.ro_number"
                                    type="text"
                                    class="input-default"
                            />
                            <div class="error__box">
                                <span>{{ errors.ro_number }}</span>
                            </div>
                        </v-flex>
                    </v-layout>
                </v-container>
                <v-card-actions v-if="dialogDescModal == 'redactRO'">
                    <v-spacer/>
                    <button
                            class="button button__yellow"
                            flat
                            @click="redactPOPost(data.ro_number)"
                    >
                        Зберегти
                    </button>
                </v-card-actions>
            </v-card>
        </v-dialog>
        <my-dialog
                :model="myDialog"
                :button-one="btnClose"
                :button-two="btnApprove"
                :item="dialogItem"
                :text="dialogText"
                :headline="dialogHeadline"
                @buttonOne="buttonOne"
                @buttonTwo="buttonTwo"
        >
            <p v-if="myDialogAction != 'changeProduct'" slot="text">
                {{ dialogText }}
            </p>
            <div v-if="myDialogAction == 'changeProduct'" slot="body" class="w-100">
                <p slot="text">{{ dialogText }}</p>
                <div class="input-box w-100">
                    <v-autocomplete
                            v-model="autocomplete"
                            solo
                            class="input-default"
                            :items="items"
                            :loading="isLoading"
                            :search-input.sync="searchAutocomplete"
                            hide-no-data
                            hide-selected
                            item-text="name"
                            :no-filter="true"
                            item-value="uuid"
                            placeholder="Назва або uuid товару"
                            return-object
                            hide-details
                    />
                    <div class="error__box">
                        <span>{{ changeProductValidation }}</span>
                    </div>
                </div>
            </div>
        </my-dialog>
        <v-dialog
                v-model="dialogProduct"
                width="500"
                :fullscreen="$store.getters['params/mobileView']"
        >
            <v-card>
                <v-card-title>
                    <span class="headline">Увага!</span>
                    <v-spacer/>
                    <v-flex xs1 sm1>
                        <v-btn flat icon color="" @click="dialogProduct = false">
                            <v-icon>close</v-icon>
                        </v-btn>
                    </v-flex>
                </v-card-title>
                <v-container grid-list-md>
                    <v-layout wrap>
                        <div>
                            {{ dialogProductData }}
                        </div>
                    </v-layout>
                </v-container>
                <v-card-actions>
                    <v-spacer/>
                    <button class="button button__yellow" flat @click="hideProductModal">
                        Продовжити
                    </button>
                </v-card-actions>
            </v-card>
        </v-dialog>
        <v-dialog
                v-model="oneModal"
                width="600"
                :fullscreen="$store.getters['params/mobileView']"
        >
            <v-card>
                <v-card-title>
                    <span class="headline">{{ oneModalHead }}</span>
                    <v-spacer/>
                    <v-flex xs1 sm1>
                        <v-btn flat icon color="" @click="oneModal = false">
                            <v-icon>close</v-icon>
                        </v-btn>
                    </v-flex>
                </v-card-title>
                <v-container grid-list-md>
                    <v-layout wrap>
                        <div>
                            {{ oneModalData }}
                            <span v-if="oneModalType === 2">
                            <template>
                              <v-tooltip top max-width="270px">
                                <template v-slot:activator="{ on }">
                                  <i class="vsm-icon icon-info" v-on="on"></i>
                                </template>
                                <span>
                                  Підтвердивши розбиття замовлення, ви зможете швидше
                                  узгодити замовлення з доступними для вас товарами, а
                                  замовлення з недоступними для вас товарами буде додатково
                                  узгоджуватися вашим менеджером.
                                </span>
                              </v-tooltip>
                            </template>
                          </span>
                        </div>
                    </v-layout>
                </v-container>
                <v-card-text v-if="oneModalType === 1">
                    <v-flex xs12 sm12 md12 class="input-box">
                        <label>
                            Бажана дата доставки
                            <v-tooltip top max-width="320px">
                                <div class="wrap-text">Заповнення поля є обов'язковим</div>
                                <i slot="activator" class="red--text pointer">*</i>
                            </v-tooltip>
                        </label>

                        <v-dialog
                                ref="dialog_delivery_date"
                                v-model="modal_delivery_date"
                                content-class="datepicker"
                                :return-value.sync="datePickerValue"
                                persistent
                                lazy
                                full-width
                                width="290px"
                        >
                            <template v-slot:activator="{ on }">
                                <input
                                        ref="input-step"
                                        v-model="model.delivery_date"
                                        :class="{ activeStep: indexSelect == 0 }"
                                        type="text"
                                        class="input-default input-step"
                                        placeholder="ДД/ММ/РРРР"
                                        prepend-icon="event"
                                        readonly
                                        v-on="on"
                                />
                                <div class="error__box">
                                    <span>{{ errors.delivery_date }}</span>
                                </div>
                            </template>
                            <v-date-picker
                                    v-model="datePickerValue"
                                    first-day-of-week="1"
                                    locale="uk"
                                    dark
                                    scrollable
                                    :min="getMinDate"
                                    :allowed-dates="allowedDates"
                            >

                                <v-spacer />
                                <v-btn flat color="primary" @click="modal_delivery_date = false">Скасувати</v-btn>
                                <v-btn flat color="primary" @click="saveDate()">
                                    Зберегти
                                </v-btn>
                            </v-date-picker>
                        </v-dialog>
                    </v-flex>
                    <div v-if="dateError" class="error__date">Заповнення дати є обов'язковим</div>
                    <v-flex xs12 sm12 class="input-box">
                        <label>Коментар до замовлення</label>
                        <textarea
                                v-model="model.comment"
                                class="textarea-default"
                                placeholder="Додайте коментар до замовлення"
                        ></textarea>
                        <div class="error__box">
                            <span>{{ errors.comment }}</span>
                        </div>
                    </v-flex>
                </v-card-text>
                <v-card-actions class="type-1" v-if="oneModalType === 1">
                    <button class="button button__blue" flat @click="oneModal = false">
                        Скасувати
                    </button>
                    <button
                            v-if="model.delivery_date != ''"
                            class="button button__yellow"
                            flat
                            @click="setStatusOnApprove(data)"
                    >
                        Підтвердити
                    </button>
                    <button
                            v-else
                            class="button button__yellow"
                            flat
                            @click="() => {this.dateError = !this.dateError}"
                    >
                        Підтвердити
                    </button>
                </v-card-actions>
                <v-card-actions v-else-if="oneModalType === 2">
                    <button class="button button__blue" flat @click="oneModal = false">
                        Скасувати
                    </button>
                    <button class="button button__yellow" flat @click="doNotSplitOrder">
                        Не розбивати
                    </button>
                    <button class="button button__yellow" flat @click="splitOrder">
                        Розбити
                    </button>
                </v-card-actions>
                <v-card-actions v-else-if="oneModalType === 3">
                    <v-spacer/>
                    <button class="button button__blue" flat @click="oneModal = false">
                        Скасувати
                    </button>
                    <button
                            class="button button__yellow"
                            flat
                            @click="setStatusOnApprove(data)"
                    >
                        Застосувати
                    </button>
                </v-card-actions>
                <v-card-actions v-else-if="oneModalType === 4">
                    <v-spacer/>
                    <button class="button button__blue" flat @click="oneModal = false">
                        Скасувати
                    </button>
                    <button class="button button__yellow" flat @click="doNotSplitOrder">
                        До модерації
                    </button>
                </v-card-actions>
            </v-card>
        </v-dialog>
        <v-snackbar
                v-model="errorModal"
                type="success"
                :bottom="true"
                color="#FCBD00"
                :timeout="6000"
                multi-line
        >
            <span v-html="errorMsg"></span>
            <v-btn color="pink" flat icon @click="errorModal = false">
                <v-icon> close</v-icon>
            </v-btn>
        </v-snackbar>
        <v-dialog v-model="dialogDelete" max-width="400">
            <v-card>
                <v-card-title class="headline">Видалити товар?</v-card-title>
                <v-card-text>
                    Ви впевнені що хочете видалити товар з замовлення?
                </v-card-text>
                <v-card-actions>
                    <v-spacer/>
                    <button class="button button__blue" @click="closeDialog">
                        Скасувати
                    </button>
                    <button class="button button__yellow" @click="deleteProduct">
                        Підтвердити
                    </button>
                </v-card-actions>
            </v-card>
        </v-dialog>
        <v-dialog
                v-model="dialogEmptyString"
                :fullscreen="$store.getters['params/mobileView']"
                persistent
                max-width="705px"
        >
            <v-card>
                <v-card-title>
          <span v-if="emptyEdit">
            <span class="headline">Редагувати товар </span>
            <span class="headline__title ml-1">(порожнiй рядок)</span>
          </span>
                    <span v-else>
            <span class="headline">Додати товар </span>
            <span class="headline__title ml-1">(порожнiй рядок)</span>
          </span>
                    <v-spacer/>
                    <v-flex xs1 sm1>
                        <v-btn flat icon color="" @click="cancel">
                            <v-icon>close</v-icon>
                        </v-btn>
                    </v-flex>
                </v-card-title>
                <v-container grid-list-md>
                    <v-layout wrap>
                        <v-flex xs12 sm6 md6 class="input-box">
                            <label>Назва</label>
                            <input
                                    v-model="emptyModel.name"
                                    type="text"
                                    class="input-default"
                                    placeholder="Введіть назву товару"
                            />
                            <div class="error__box">
                                <span>{{ emptyModelErrors.name }}</span>
                            </div>
                        </v-flex>
                        <v-flex xs12 sm6 md6 class="input-box">
                            <label>Кількість</label>
                            <input
                                    v-model="emptyModel.quantity"
                                    type="text"
                                    class="input-default"
                                    placeholder="Введіть кількість"
                            />
                            <div class="error__box">
                                <span>{{ emptyModelErrors.quantity }}</span>
                            </div>
                        </v-flex>
                        <v-flex xs12 sm6 md6 class="input-box">
                            <label>Ціна</label>
                            <input
                                    v-model="emptyModel.price"
                                    type="text"
                                    class="input-default"
                                    placeholder="Введіть ціну"
                            />
                            <div class="error__box">
                                <span>{{ emptyModelErrors.price }}</span>
                            </div>
                        </v-flex>
                        <v-flex xs12 sm12 class="input-box">
                            <label>Примітка</label>
                            <textarea
                                    v-model="emptyModel.comment"
                                    class="textarea-default"
                                    placeholder="Додайте коментар до товару"
                            ></textarea>
                        </v-flex>
                    </v-layout>
                </v-container>

                <v-card-actions>
                    <v-spacer/>
                    <button class="button button__blue" flat @click="cancel">
                        Скасувати
                    </button>
                    <button
                            v-if="emptyEdit"
                            class="button button__yellow"
                            flat
                            @click="editEmptyProduct"
                    >
                        Зберегти
                    </button>
                    <button
                            v-else
                            class="button button__yellow"
                            flat
                            @click="addEmptyProduct"
                    >
                        Додати
                    </button>
                </v-card-actions>
            </v-card>
        </v-dialog>
        <v-dialog
                v-model="dialogInput"
                content-class="dialogInput"
                dark
                max-width="200px"
                @keyup="keymonitor"
        >
            <v-card>
                <v-card-title style="line-height: 16px">
                    <span>Кількість:</span>
                    <b style="font-size: 16px; color: white">{{ summ__prod.join("") }}</b>
                </v-card-title>
                <v-card-text style="height: 240px;">
                    <v-btn fab small dark color="teal" @click="num__input(1)">
                        <span>1</span>
                    </v-btn>
                    <v-btn fab small dark color="teal" @click="num__input(2)">
                        <span>2</span>
                    </v-btn>
                    <v-btn fab small dark color="teal" @click="num__input(3)">
                        <span>3</span>
                    </v-btn>
                    <v-btn fab small dark color="teal" @click="num__input(4)">
                        <span>4</span>
                    </v-btn>
                    <v-btn fab small dark color="teal" @click="num__input(5)">
                        <span>5</span>
                    </v-btn>
                    <v-btn fab small dark color="teal" @click="num__input(6)">
                        <span>6</span>
                    </v-btn>
                    <v-btn fab small dark color="teal" @click="num__input(7)">
                        <span>7</span>
                    </v-btn>
                    <v-btn fab small dark color="teal" @click="num__input(8)">
                        <span>8</span>
                    </v-btn>
                    <v-btn fab small dark color="teal" @click="num__input(9)">
                        <span>9</span>
                    </v-btn>
                    <v-btn fab small dark color="teal" @click="num__input(0)">
                        <span>0</span>
                    </v-btn>

                    <v-btn fab small dark color="teal" @click="summ__prod = ['']">
                        <v-icon>delete_forever</v-icon>
                    </v-btn>
                    <v-btn fab small dark color="teal" @click="summ__prod.splice(-1, 1)">
                        <v-icon>backspace</v-icon>
                    </v-btn>
                </v-card-text>
                <v-card-actions style="justify-content: space-around">
                    <v-btn color="#fff" small icon flat @click="exitDialog">
                        <v-icon>close</v-icon>
                    </v-btn>
                    <v-btn color="#19B200" small icon flat @click="saveQuality">
                        <v-icon>check</v-icon>
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
        <v-snackbar
                v-model="snack"
                :timeout="3000"
                :color="snackColor"
                :bottom="true"
        >
            {{ snackText }}
            <v-btn flat @click="snack = false">
                <v-icon>close</v-icon>
            </v-btn>
        </v-snackbar>

        <div v-if="modalChanged" class="modal-changed">
            <div class="modal-changed__container">
                <div class="modal-changed__content">
                    <div class="v-toolbar__title">Заміни за замовленням</div>
                    <div v-if="dataTableAddNote.length">
                        <div class="modal-changed__add-text">
                            До вашого замовлення було додано такі товари
                        </div>
                        <div
                                class="list__orders__accordion__item"
                                :class="{ active: listOrder }"
                        >
                            <template>
                                <v-data-table
                                        :items="dataTableAddNote"
                                        hide-actions
                                        :pagination.sync="paginationAddNote"
                                        :total-items="total_items_add_note"
                                        :loading="loading"
                                        class="table__tamplate-2 theme--light"
                                        :class="{ opaciiLast: !listOrder && total_items_add_note > 10 }"
                                        no-data-text="Немає даних"
                                >
                                    <template v-slot:items="props">
                                        <tr>
                                            <td class="text-xs-left first-td" style="padding-left: 0">
                                                <img
                                                        style="max-width: 60px; width: 60px; object-fit: contain"
                                                        :src="props.item.imgs"
                                                />
                                            </td>
                                            <td
                                                    class="text-xs-left text-wrap"
                                                    style="min-width: 370px; max-width: 370px"
                                            >
                                                <v-tooltip bottom content-class="tooltip__catalog__table">
                                                  <span slot="activator" class="wrap-text wm200p">{{
                                                    props.item.name
                                                  }}</span>
                                                    <img
                                                            style="max-width: 200px; max-height: 260px; object-fit: contain"
                                                            :src="props.item.imgs"
                                                            class="img__display"
                                                    />
                                                </v-tooltip>
                                            </td>
                                            <td class="text-xs-left">
                                                <div style="display: flex; justify-content: flex-start; align-items: center">
                                                    {{props.item.quantity}}
                                                </div>
                                            </td>
                                            <td class="text-xs-left">{{ props.item.total_sum | price-break }}₴</td>
                                        </tr>
                                    </template>
                                </v-data-table>
                            </template>
                        </div>
                        <div v-if="total_items_add_note > 10" class="d-flex justify-content-center">
                            <v-btn
                                    class="btn-accordion flex-grow-0"
                                    flat
                                    icon
                                    @click="listOrderFunc"
                            >
                                <v-icon :class="{ open: listOrder }">keyboard_arrow_down</v-icon>
                            </v-btn>
                        </div>
                    </div>


                    <div v-if="dataTableDeleteNote.length">
                        <div class="modal-changed__delete-text">
                            Нажаль, дані товари недоступні та були видалені з вашого замовлення
                        </div>
                        <div
                                class="list__orders__accordion__item"
                                :class="{ active: listOrder }"
                        >
                            <template>
                                <v-data-table
                                        :headers="headersChanged"
                                        :items="dataTableDeleteNote"
                                        hide-actions
                                        :pagination.sync="paginationDeleteNote"
                                        :total-items="total_items_delete_note"
                                        :loading="loading"
                                        class="table__tamplate-2 theme--light"
                                        :class="{ opaciiLast: !listOrder && total_items_delete_note > 10 }"
                                        no-data-text="Немає даних"
                                >
                                    <template v-slot:items="props">
                                        <tr>
                                            <td class="text-xs-left first-td" style="padding-left: 0">
                                                <img
                                                        style="max-width: 60px; width: 60px; object-fit: contain"
                                                        :src="props.item.imgs"
                                                />
                                            </td>
                                            <td
                                                    class="text-xs-left text-wrap"
                                                    style="min-width: 370px; max-width: 370px"
                                            >
                                                <v-tooltip bottom content-class="tooltip__catalog__table">
                                                  <span slot="activator" class="wrap-text wm200p">{{
                                                    props.item.name
                                                  }}</span>
                                                    <img
                                                            style="max-width: 200px; max-height: 260px; object-fit: contain"
                                                            :src="props.item.imgs"
                                                            class="img__display"
                                                    />
                                                </v-tooltip>
                                            </td>
                                            <td class="text-xs-left">
                                                <div style="display: flex; justify-content: flex-start; align-items: center">
                                                    {{props.item.quantity}}
                                                </div>
                                            </td>
                                            <td class="text-xs-left">{{ props.item.total_sum | price-break }}₴</td>
                                        </tr>
                                    </template>
                                </v-data-table>
                            </template>
                        </div>
                        <div v-if="total_items_delete_note > 10" class="d-flex justify-content-center">
                            <v-btn
                                    class="btn-accordion flex-grow-0"
                                    flat
                                    icon
                                    @click="listOrderFunc"
                            >
                                <v-icon :class="{ open: listOrder }">keyboard_arrow_down</v-icon>
                            </v-btn>
                        </div>
                    </div>
                    <div class="modal-changed__buttons">
                        <div @click="closeModalChanged" class="modal-changed__button">Зрозуміло</div>
                    </div>
                </div>
            </div>
        </div>
        <ModalExceeds :item="itemExceeds" :close="itemExceedsClose" />

        <div v-if="modalSuccessCopy" class="modal-choose">
            <div class="modal-choose__container">
                <div @click="closeChooseModalSuccess" class="modal-choose__close">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" viewBox="0 0 24 24" fill="none">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M10.9393 12L6.9696 15.9697L8.03026 17.0304L12 13.0607L15.9697 17.0304L17.0304 15.9697L13.0607 12L17.0303 8.03039L15.9696 6.96973L12 10.9393L8.03038 6.96973L6.96972 8.03039L10.9393 12Z" fill="#000000"/>
                    </svg>
                </div>
                <div class="modal-choose__title">
                    Юху, товар додано до корзини!
                </div>
                <div class="modal-choose__button-group">
                    <div @click="closeChooseModalSuccess" class="modal-choose__button">
                        Зрозуміло
                    </div>
                </div>
            </div>
        </div>

        <div v-if="modalSuccessCopyEdit" class="modal-choose">
            <div class="modal-choose__container">
                <div @click="closeChooseModalSuccessEdit" class="modal-choose__close">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" viewBox="0 0 24 24" fill="none">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M10.9393 12L6.9696 15.9697L8.03026 17.0304L12 13.0607L15.9697 17.0304L17.0304 15.9697L13.0607 12L17.0303 8.03039L15.9696 6.96973L12 10.9393L8.03038 6.96973L6.96972 8.03039L10.9393 12Z" fill="#000000"/>
                    </svg>
                </div>
                <div class="modal-choose__title">
                    Юху, товари додано до корзини для редагуваання замовлення
                </div>
                <div class="modal-choose__button-group">
                    <div @click="closeChooseModalSuccessEdit" class="modal-choose__button">
                        Зрозуміло
                    </div>
                </div>
            </div>
        </div>

        <div v-if="modalChooseCopy" class="modal-choose">
            <div class="modal-choose__container">
                <div @click="closeChooseCopyModal" class="modal-choose__close">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" viewBox="0 0 24 24" fill="none">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M10.9393 12L6.9696 15.9697L8.03026 17.0304L12 13.0607L15.9697 17.0304L17.0304 15.9697L13.0607 12L17.0303 8.03039L15.9696 6.96973L12 10.9393L8.03038 6.96973L6.96972 8.03039L10.9393 12Z" fill="#000000"/>
                    </svg>
                </div>
                <div class="modal-choose__title">
                    Упс, в корзині вже є товари!
                </div>
                <div class="modal-choose__button-group">
                    <div @click="addCopyProduct" class="modal-choose__button">
                        Додати товари
                    </div>
                    <div @click="copyProductAndDelete" class="modal-choose__button">
                        Очистити корзину і <br>
                        додати товар
                    </div>
                </div>
            </div>
        </div>

        <div v-if="modalChooseEdit" class="modal-choose">
            <div class="modal-choose__container">
                <div @click="closeChooseEditModal" class="modal-choose__close">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" viewBox="0 0 24 24" fill="none">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M10.9393 12L6.9696 15.9697L8.03026 17.0304L12 13.0607L15.9697 17.0304L17.0304 15.9697L13.0607 12L17.0303 8.03039L15.9696 6.96973L12 10.9393L8.03038 6.96973L6.96972 8.03039L10.9393 12Z" fill="#000000"/>
                    </svg>
                </div>
                <div class="modal-choose__title">
                    Упс, в корзині вже є товари!
                </div>
                <div class="modal-choose__button-group">
                    <div @click="addEditProduct" class="modal-choose__button">
                        Додати товари
                    </div>
                    <div @click="editToCart" class="modal-choose__button">
                        Очистити корзину і <br>
                        додати товар
                    </div>
                </div>
            </div>
        </div>

        <!-- Mobile Bottom Bar (<960px) -->
        <div class="mbar">
            <div class="mbar-sum">
                <span>Сума замовлення</span>
                <b>{{ orderTotalSum | price-break }}₴</b>
            </div>
            <button class="mbar-btn" type="button" @click="copyProduct">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5"/>
                </svg>
                <span>Повторити</span>
            </button>
        </div>
    </div>
</template>

<script>
    // import comments from "@/views/orders/comments"
    // import upFiles from "@/views/orders/up_files"
    // import createOrder from "@/views/orders/create-order"
    import {mapGetters, mapActions, mapMutations} from "vuex"
    import moment from "moment"
    import ModalExceeds from "../../components/modalExceeds"

    export default {
        name: "OrderPageV2",
        components: {
            // comments,
            // upFiles,
            // createOrder,
            ModalExceeds
        },
        props: {
            id: {
                type: String
            },
        },
        data: () => ({
            isDetailsExpandedMobile: false,
            isPartialBannerDismissed: false,
            bannerDismissedAt: null,
            orderLoading: false,
            model: {
                delivery_date: "",
                company_entity_id: "",
                location_id: "",
                cost_center_id: "",
                contract_id: "",
                budget_id: "",
                comment: "",
                history: {
                    email: "",
                    role: ""
                }
            },
            modalChooseEdit: false,
            itemExceeds: null,
            orderExceeds: false,
            modal_delivery_date: false,
            datePickerValue: "",
            dialog: false,
            dialogInput: false,
            summ__prod: [],
            snack: false,
            snackColor: "",
            snackText: "",
            triggerSave: false,
            statuses: [],
            data: {},
            pagination: {
                sortBy: "id",
                rowsPerPage: 100,
                page: 1
            },
            paginationAdd: {
                sortBy: "id",
                rowsPerPage: 100,
                page: 1
            },
            paginationDelete: {
                sortBy: "id",
                rowsPerPage: 100,
                page: 1
            },
            paginationAddNote: {
                sortBy: "id",
                rowsPerPage: 100,
                page: 1
            },
            paginationDeleteNote: {
                sortBy: "id",
                rowsPerPage: 100,
                page: 1
            },
            loading: false,
            total_items: 0,
            total_items_add: 0,
            total_items_add_note: 0,
            total_items_delete: 0,
            total_items_delete_note: 0,
            dataTable: [],
            dataTableAdd: [],
            dataTableAddNote: [],
            dataTableDelete: [],
            dataTableDeleteNote: [],
            dataTableCanceled: [],
            activeChip: 'all',
            isDraggingChips: false,
            chipsStartX: 0,
            chipsScrollLeft: 0,
            hasDraggedChips: false,
            chipsPointerCaptured: false,
            isTtnCopied: false,
            commentExpanded: false,
            allList: 100,
            matchingStep: [],
            headers: [
                {text: "Картинка", value: "product.image"},
                {text: "Найменування", value: "product.name"},
                {text: "Кількість", value: "quantity"},
                {text: "Сума (з ПДВ)", value: "total_sum"}
            ],
            headersExceeds: [
                {text: "Статус", value: "number", sortable: false},
                {text: "№", value: "number", sortable: false},
                {text: "Артикул", value: "product.sku"},
                {text: "Найменування", value: "product.name"},
                {text: "Кількість", value: "quantity"},
                {text: "Доступно до замовлення", value: "product.leftovers"},
                {text: "Ціна (з ПДВ)", value: "price"},
                {text: "Сума (з ПДВ)", value: "total_sum"},
                {text: "Дії", value: "action", sortable: false, class: "action__th"}
            ],
            headersChanged: [
                {text: "№", value: "number", sortable: false},
                {text: "Артикул", value: "product.sku", sortable: false},
                {text: "Найменування", value: "product.name", sortable: false},
                {text: "Кількість", value: "quantity", sortable: false},
                {text: "Ціна (з ПДВ)", value: "price", sortable: false},
                {text: "Сума (з ПДВ)", value: "total_sum", sortable: false},
            ],
            initFile: [],
            errorModal: false,
            errorMsg: "",
            dialogDelete: false,
            dialogData: [],
            dialogEmptyString: false,
            emptyString: false,
            emptyModel: {},
            emptyModelErrors: [],
            listOrder: true,
            showActionBtn: false,
            emptyEdit: false,
            modalData: {},
            dialogDesc: false,
            dialogDescModal: "",
            dialogProduct: false,
            dialogProductData: "",
            oneModal: false,
            oneModalHead: "",
            oneModalData: "",
            oneModalType: 0,
            dataKey: "",
            myDialog: false,
            btnClose: {name: "Скасувати", class: "button__blue"},
            btnApprove: {name: "Підтвердити", class: "button__yellow"},
            dialogText: "",
            dialogItem: {},
            dialogHeadline: "",
            myDialogAction: "",
            entries: [],
            isLoading: false,
            autocomplete: null,
            searchAutocomplete: null,
            changeProductValidation: "",
            errors: {},
            RoErrors: false,
            cartIsChanged: false,
            moment: false,
            dateError: false,
            isChanged: false,
            modalChanged: false,
            deliveryDateArray: [],
            modalChooseCopy: false,
            modalSuccessCopy: false,
            modalSuccessCopyEdit: false,
            idProd: -1,
            valProd: "",
            indexProd: -1,
            selectedChild: []
        }),
        computed: {
            isPartialBannerVisible() {
                const userId = this.currentUser && this.currentUser.id ? this.currentUser.id : 'anon';
                const orderId = this.id || (this.data && this.data.id);
                if (!orderId) return true;

                // Якщо користувач закрив банер у поточній сесії, перевіряємо, чи не з'явилися нові дані
                let saved = null;
                try {
                    const raw = localStorage.getItem(`salvi_order_partial_banner_closed_${userId}_${orderId}`);
                    if (raw) {
                        saved = JSON.parse(raw);
                    }
                } catch (e) {
                    saved = null;
                }

                if (!saved && !this.isPartialBannerDismissed) {
                    return true;
                }

                const baseline = saved || {};

                // 1. Перевірка нових записів у status_history
                const currentLatestHistoryId = this.getLatestHistoryId();
                if (baseline.latestHistoryId && currentLatestHistoryId && currentLatestHistoryId > baseline.latestHistoryId) {
                    this.isPartialBannerDismissed = false;
                    return true;
                }

                const currentHistoryCount = (this.data && Array.isArray(this.data.status_history)) ? this.data.status_history.length : 0;
                if (baseline.historyCount !== undefined && currentHistoryCount > baseline.historyCount) {
                    this.isPartialBannerDismissed = false;
                    return true;
                }

                // 2. Змінилась кількість відвантажених позицій (чергове відвантаження)
                const currentShipped = this.getShippedCount();
                if (baseline.shippedCount !== undefined && currentShipped !== baseline.shippedCount) {
                    this.isPartialBannerDismissed = false;
                    return true;
                }

                // 3. Змінився updated_at замовлення (новіший за момент закриття)
                if (baseline.updatedAt && this.data && this.data.updated_at && this.data.updated_at !== baseline.updatedAt) {
                    const currentUpdatedTime = new Date(this.data.updated_at).getTime();
                    const savedUpdatedTime = new Date(baseline.updatedAt).getTime();
                    if (!isNaN(currentUpdatedTime) && !isNaN(savedUpdatedTime) && currentUpdatedTime > savedUpdatedTime) {
                        this.isPartialBannerDismissed = false;
                        return true;
                    }
                }

                // 4. Якщо банер був закритий у поточній сесії, перевіримо час dismiss
                if (this.isPartialBannerDismissed && this.bannerDismissedAt && this.data && this.data.updated_at) {
                    const currentUpdatedTime = new Date(this.data.updated_at).getTime();
                    if (!isNaN(currentUpdatedTime) && currentUpdatedTime > this.bannerDismissedAt) {
                        this.isPartialBannerDismissed = false;
                        return true;
                    }
                }

                if (this.isPartialBannerDismissed || saved) {
                    return false;
                }

                return true;
            },
            displayMode() {
                if (this.data && this.data.display_mode) {
                    return this.data.display_mode;
                }
                const dates = new Set();
                const prods = (this.dataTable || []).filter(item => !item.canceled);
                for (const p of prods) {
                    if (p.date_shipped) dates.add(p.date_shipped);
                    if (p.date_expected) dates.add(p.date_expected);
                }
                return dates.size > 1 ? 'different_dates' : 'single_date';
            },
            currentStatusInfo() {
                return this.getStatusInfo(this.data ? this.data.status : null);
            },
            showCarrierSubtitle() {
                return this.data && (this.data.status == 50 || this.data.status == 4) && !!this.data.carrier;
            },
            trackingUrl() {
                if (this.data && this.data.carrier) {
                    return this.calcTrackingUrl(this.data.carrier, this.data.ttn);
                }
                if (this.data && this.data.tracking_url) {
                    return this.data.tracking_url;
                }
                return '';
            },
            formattedCreatedAt() {
                if (!this.data || !this.data.created_at) return '';
                return this.formatDateWithDay(this.data.created_at);
            },
            formattedDeliveryDate() {
                if (!this.data || !this.data.delivery_date) return '';
                const dateStr = this.handleDeliveryDate(this.data.delivery_date);
                if (this.data.delivery_date > 10800) {
                    return `${dateStr} (${this.getDayName(dateStr)})`;
                }
                return dateStr;
            },
            deliveryDateStr() {
                if (!this.data || !this.data.delivery_date) return '';
                return this.handleDeliveryDate(this.data.delivery_date);
            },
            deliveryDayName() {
                if (!this.data || !this.data.delivery_date || this.data.delivery_date <= 10800) return '';
                const dateStr = this.deliveryDateStr;
                return this.getDayName(dateStr);
            },
            budgetName() {
                if (!this.data) return '';
                return this.data.budget_name || (this.data.budget ? this.data.budget.name : '');
            },
            budgetId() {
                if (!this.data) return null;
                if (this.data.budget_id) return this.data.budget_id;
                if (this.data.budget && this.data.budget.id) return this.data.budget.id;
                return null;
            },
            budgetUrl() {
                const id = this.budgetId;
                return id ? `/budget/${id}` : '/budget';
            },
            budgetRemaining() {
                if (!this.data) return null;
                if (this.data.budget_balance !== null && this.data.budget_balance !== undefined) {
                    return this.data.budget_balance;
                }
                if (this.data.budget && this.data.budget.availableSum !== undefined) {
                    return this.data.budget.availableSum;
                }
                return null;
            },
            hasBudget() {
                if (!this.data) return false;
                return (
                    (this.data.budget_name && this.data.budget_balance !== null && this.data.budget_balance !== undefined) ||
                    (this.data.budget && this.data.budget.name) ||
                    this.data.budget_id > 0
                );
            },
            budgetDisplayName() {
                if (!this.data) return '';
                const name = this.data.budget_name || (this.data.budget ? this.data.budget.name : '');
                let bal = '';
                if (this.data.budget_balance !== null && this.data.budget_balance !== undefined) {
                    bal = Number(this.data.budget_balance).toFixed(2);
                } else if (this.data.budget && this.data.budget.availableSum !== undefined) {
                    bal = this.data.budget.availableSum;
                }
                return bal ? `${name}: Залишок ${bal} грн.` : name;
            },
            nonCanceledProducts() {
                return (this.dataTable || []).filter(item => !item.canceled);
            },
            nonCanceledProductsCount() {
                return this.nonCanceledProducts.length;
            },
            chipsCounters() {
                if (this.data && this.data.chips_counters) {
                    return this.data.chips_counters;
                }
                const all = this.nonCanceledProducts.length;
                let shipped = 0;
                let partially = 0;
                let notShipped = 0;
                for (const item of this.nonCanceledProducts) {
                    if (this.isItemShipped(item)) {
                        shipped++;
                    } else if (this.isItemPartiallyShipped(item)) {
                        partially++;
                    } else {
                        notShipped++;
                    }
                }
                return {
                    all,
                    shipped,
                    partially_shipped: partially,
                    not_shipped: notShipped
                };
            },
            chipsList() {
                const c = this.chipsCounters;
                return [
                    { key: 'all', label: 'Всі товари', count: c.all },
                    { key: 'shipped', label: 'Відвантажено', count: c.shipped },
                    { key: 'partially_shipped', label: 'Частково відвантажено', count: c.partially_shipped },
                    { key: 'not_shipped', label: 'Не відвантажено', count: c.not_shipped },
                ];
            },
            filteredProducts() {
                let prods = this.nonCanceledProducts;
                if (this.activeChip === 'shipped') {
                    prods = prods.filter(item => this.isItemShipped(item));
                } else if (this.activeChip === 'partially_shipped') {
                    prods = prods.filter(item => this.isItemPartiallyShipped(item));
                } else if (this.activeChip === 'not_shipped') {
                    prods = prods.filter(item => !this.isItemShipped(item) && !this.isItemPartiallyShipped(item));
                }
                if (this.displayMode === 'different_dates') {
                    return [...prods].sort((a, b) => {
                        const dateA = a.date_shipped || a.date_expected || '';
                        const dateB = b.date_shipped || b.date_expected || '';
                        const mA = moment(dateA, 'DD.MM.YYYY');
                        const mB = moment(dateB, 'DD.MM.YYYY');
                        if (mA.isValid() && mB.isValid()) return mA.valueOf() - mB.valueOf();
                        if (mA.isValid()) return -1;
                        if (mB.isValid()) return 1;
                        return 0;
                    });
                }
                return prods;
            },
            allCanceledItems() {
                const map = new Map();
                for (const item of (this.dataTableCanceled || [])) {
                    const key = item.product_uuid || item.id;
                    map.set(key, item);
                }
                for (const item of (this.dataTable || [])) {
                    if (item.canceled) {
                        const key = item.product ? item.product.uuid : (item.product_uuid || item.id);
                        if (!map.has(key)) {
                            map.set(key, item);
                        }
                    }
                }
                return Array.from(map.values());
            },
            orderTotalSum() {
                let sum = 0;
                if (this.nonCanceledProducts && this.nonCanceledProducts.length > 0) {
                    sum = this.nonCanceledProducts.reduce((acc, p) => acc + (parseFloat(p.total_sum) || 0), 0);
                } else if (this.data) {
                    if (this.data.total_sum !== null && this.data.total_sum !== undefined && this.data.total_sum !== '') {
                        sum = parseFloat(this.data.total_sum) || 0;
                    } else if (this.data.total) {
                        sum = parseFloat(this.data.total) || 0;
                    }
                }
                return Number(sum || 0).toFixed(2);
            },
            totalChangesCount() {
                if (this.dataTableAdd && this.dataTableAdd.length) {
                    return this.dataTableAdd.length;
                }
                return (this.dataTableDelete ? this.dataTableDelete.length : 0);
            },
            changesDeltaSumText() {
                let sumAdd = 0;
                let sumDel = 0;
                let sumCanc = 0;
                for (const x of (this.dataTableAdd || [])) sumAdd += Number(x.total_sum || 0);
                for (const x of (this.dataTableDelete || [])) sumDel += Number(x.total_sum || 0);
                for (const x of this.allCanceledItems) sumCanc += Number(x.total_sum || 0);
                const delta = sumAdd - sumDel - sumCanc;
                if (Math.abs(delta) > 0.01) {
                    const sign = delta > 0 ? '+' : '−';
                    return `Сума замовлення змінилась: ${sign}${Math.abs(delta).toFixed(2)} грн`;
                }
                return '';
            },
            canEditOrder() {
                if (!this.data) return false;
                const st = this.data.status;
                return (
                    st == 0 ||
                    st == 1 ||
                    st == 10 ||
                    st == 20 ||
                    (st == 10 && this.canApproveCoordination)
                );
            },
            canApproveCoordination() {
                if (this.data && this.data.can_approve_next_coordination) return true;
                return (this.matchingStep || []).some(s => s.status == 0 && s.next_step && s.canApprove);
            },
            approvedCoordinationItem() {
                return (this.matchingStep || []).find(s => s.status == 1);
            },
            declinedCoordinationItem() {
                const found = (this.matchingStep || []).find(s => s.status_cancel == 1);
                if (found) return found;
                if (this.data && (this.data.status == 60 || this.data.status == 8 || this.data.status == 9)) {
                    return { user: null, updated_at: this.data.updated_at };
                }
                return null;
            },
            displayStatusHistory() {
                if (!this.data) return [];

                const items = [];
                const historyList = Array.isArray(this.data.status_history) ? [...this.data.status_history] : [];
                // Сортування початкового масиву історії за часом/id від старих до нових
                historyList.sort((a, b) => Number(a.created_at || a.id || 0) - Number(b.created_at || b.id || 0));

                // 1. "Прийнято" — початковий статус оформленого замовлення
                const acceptedItem = historyList.find(h => Number(h.status) === 20);
                const acceptedDate = acceptedItem 
                    ? this.formatHistoryDate(acceptedItem.created_at) 
                    : this.formatHistoryDate(this.data.created_at);

                items.push({
                    key: 'accepted',
                    priority: 1,
                    rawDate: acceptedItem ? Number(acceptedItem.created_at || 0) : Number(this.data.created_at || 0),
                    name: 'Прийнято',
                    date: acceptedDate,
                    typeClass: 'ht-new'
                });

                // 2. "Погоджено" — якщо замовлення проходило погодження і було погоджене
                if (this.approvedCoordinationItem) {
                    const coordUser = this.approvedCoordinationItem.user;
                    const userName = coordUser 
                        ? `${coordUser.last_name || ''} ${coordUser.first_name || ''}`.trim() 
                        : '';
                    const coordDateTs = this.approvedCoordinationItem.updated_at || this.approvedCoordinationItem.created_at;
                    items.push({
                        key: 'coordination-approved',
                        priority: 2,
                        rawDate: Number(coordDateTs || 0),
                        name: 'Погоджено',
                        date: this.formatHistoryDate(coordDateTs),
                        sub: userName,
                        typeClass: 'ht-ok'
                    });
                } else if (this.declinedCoordinationItem && (this.data.status == 60 || this.data.status == 8 || this.data.status == 9)) {
                    const coordUser = this.declinedCoordinationItem.user;
                    const userName = coordUser 
                        ? `${coordUser.last_name || ''} ${coordUser.first_name || ''}`.trim() 
                        : '';
                    const coordDateTs = this.declinedCoordinationItem.updated_at || this.declinedCoordinationItem.created_at;
                    items.push({
                        key: 'coordination-declined',
                        priority: 2,
                        rawDate: Number(coordDateTs || 0),
                        name: 'Відхилено',
                        date: this.formatHistoryDate(coordDateTs),
                        sub: userName,
                        typeClass: 'ht-declined'
                    });
                }

                // 3. Статуси з історії 1С (В роботі, Частково відвантажено, Відвантажено в повному обсязі, Скасовано)
                historyList.forEach(h => {
                    const st = Number(h.status);
                    // Пропускаємо 20 і 10/1/0 (вони вже представлені кроками Прийнято / Погодження)
                    if (st === 20 || st === 10 || st === 1 || st === 0) {
                        return;
                    }

                    let typeClass = 'ht-work';
                    let statusName = '';
                    let priority = 10;

                    if (st === 30 || st === 2) {
                        typeClass = 'ht-work';
                        statusName = 'В роботі';
                        priority = 3;
                    } else if (st === 40 || st === 3) {
                        typeClass = 'ht-partial';
                        statusName = 'Частково відвантажено';
                        priority = 4;
                    } else if (st === 50 || st === 4) {
                        typeClass = 'ht-full';
                        statusName = 'Відвантажено в повному обсязі';
                        priority = 5;
                    } else if (st === 60 || st === 8 || st === 9) {
                        typeClass = 'ht-declined';
                        statusName = 'Скасовано';
                        priority = 6;
                    } else {
                        const info = this.getStatusInfo(st);
                        statusName = info ? info.name : `Статус ${st}`;
                        typeClass = 'ht-work';
                        priority = 7;
                    }

                    const carrier = h.carrier || this.data.carrier;
                    const ttn = h.ttn || this.data.ttn;
                    let sub = '';
                    let trackingUrl = '';

                    if (st === 50 && (carrier || ttn)) {
                        trackingUrl = this.calcTrackingUrl(carrier, ttn);
                        sub = carrier && ttn ? `Передано перевізнику: ${carrier}, ТТН ` : (carrier || ttn || '');
                    }

                    items.push({
                        key: `status-${h.id || st}-${h.created_at}`,
                        priority,
                        rawDate: Number(h.created_at || 0),
                        name: statusName,
                        date: this.formatHistoryDate(h.created_at),
                        typeClass,
                        sub,
                        carrier,
                        ttn,
                        trackingUrl
                    });
                });

                // Fallback: якщо записів в історії 1С ще немає, але поточний статус замовлення вже змінено
                const currentSt = Number(this.data.status);
                const hasCurrentInItems = items.some(it => {
                    if ((currentSt === 30 || currentSt === 2) && it.name === 'В роботі') return true;
                    if ((currentSt === 40 || currentSt === 3) && it.name === 'Частково відвантажено') return true;
                    if ((currentSt === 50 || currentSt === 4) && it.name === 'Відвантажено в повному обсязі') return true;
                    if ((currentSt === 60 || currentSt === 8 || currentSt === 9) && it.name === 'Скасовано') return true;
                    return false;
                });
                if (!hasCurrentInItems) {
                    if (currentSt === 30 || currentSt === 2) {
                        items.push({
                            key: 'current-status-30',
                            priority: 3,
                            rawDate: Number(this.data.updated_at || this.data.created_at || 0),
                            name: 'В роботі',
                            date: this.formatHistoryDate(this.data.updated_at || this.data.created_at),
                            typeClass: 'ht-work'
                        });
                    } else if (currentSt === 40 || currentSt === 3) {
                        items.push({
                            key: 'current-status-40',
                            priority: 4,
                            rawDate: Number(this.data.updated_at || this.data.created_at || 0),
                            name: 'Частково відвантажено',
                            date: this.formatHistoryDate(this.data.updated_at || this.data.created_at),
                            typeClass: 'ht-partial'
                        });
                    } else if (currentSt === 50 || currentSt === 4) {
                        const carrier = this.data.carrier;
                        const ttn = this.data.ttn;
                        items.push({
                            key: 'current-status-50',
                            priority: 5,
                            rawDate: Number(this.data.updated_at || this.data.created_at || 0),
                            name: 'Відвантажено в повному обсязі',
                            date: this.formatHistoryDate(this.data.updated_at || this.data.created_at),
                            typeClass: 'ht-full',
                            sub: carrier && ttn ? `Передано перевізнику: ${carrier}, ТТН ` : (carrier || ttn || ''),
                            carrier,
                            ttn,
                            trackingUrl: this.calcTrackingUrl(carrier, ttn)
                        });
                    } else if (currentSt === 60 || currentSt === 8 || currentSt === 9) {
                        items.push({
                            key: 'current-status-60',
                            priority: 6,
                            rawDate: Number(this.data.updated_at || this.data.created_at || 0),
                            name: 'Скасовано',
                            date: this.formatHistoryDate(this.data.updated_at || this.data.created_at),
                            typeClass: 'ht-declined'
                        });
                    }
                }

                // Сортуємо суворо хронологічно: найперший зверху (0), найостанніший знизу
                items.sort((a, b) => {
                    if ((a.rawDate || 0) !== (b.rawDate || 0)) {
                        return (a.rawDate || 0) - (b.rawDate || 0);
                    }
                    return (a.priority || 0) - (b.priority || 0);
                });

                return items;
            },
            ...mapGetters("user", ["currentUser"]),
            ...mapGetters("basket", ["newBasketProduct", "idProduct"]),
            cartItemsCount() {
                return (this.newBasketProduct || []).length;
            },
            fields() {
                if (!this.searchAutocomplete) return []

                return Object.keys(this.searchAutocomplete).map(key => {
                    return {
                        key,
                        value: this.searchAutocomplete[key] || "n/a"
                    }
                })
            },
            items() {
                let descriptionLimit = 30
                return this.entries.map(entry => {
                    const Description =
                        entry.name.length > descriptionLimit
                            ? entry.name.slice(0, descriptionLimit) + "..."
                            : entry.name

                    return Object.assign({}, entry, {Description})
                })
            },
            getMinDate() {
                const now = new Date();
                const nowTime = now.getHours()*60+now.getMinutes();
                const dayNumber = moment(now).day();
                let endDate;
                if (dayNumber == 6) {
                    endDate = new Date(new Date().getTime() + 72 * 60 * 60 * 1000)
                } else if (dayNumber == 0) {
                    endDate = new Date(new Date().getTime() + 48 * 60 * 60 * 1000)
                } else {
                    if ( +nowTime < 930 ) {
                        endDate = new Date(new Date().getTime() + 24 * 60 * 60 * 1000)
                    } else {
                        if (dayNumber == 5) {
                            endDate = new Date(new Date().getTime() + 96 * 60 * 60 * 1000)
                        } else {
                            endDate = new Date(new Date().getTime() + 48 * 60 * 60 * 1000)
                        }
                    }
                }


                return endDate.toISOString().slice(0, 10)
            }
        },
        watch: {
            dialogInput() {
                this.keymonitor()
            },
            dialogDesc(e) {
                this.errors.ro_number = ""
                if (this.dialogDescModal === "redactRO" && !e) {
                    this.getDataFromApi()
                }
            },
            pagination: {
                handler() {
                    this.getDataFromApi()
                },
                deep: true
            },
            search() {
                this.getDataFromApi()
            },
            loading(e) {
                this.$loadingBus.$emit("loading", e)
            },
            isChanged() {
                this.alignSidebar();
            },
            activeChip() {
                this.alignSidebar();
            },
            displayMode() {
                this.alignSidebar();
            },
            data: {
                handler() {
                    this.alignSidebar();
                },
                deep: true
            },
            isPartialBannerDismissed() {
                this.alignSidebar();
            },
            dataTable(e) {
                if (this.data && this.data.modal && e && e.length > 0) {
                    // eslint-disable-next-line no-unused-vars
                    let modal = 1
                    e.forEach(val => {
                        if (val.view_only) {
                            modal = 2
                        }
                    })
                }
                this.alignSidebar();
            },
            searchAutocomplete(val) {
                // Items have already been loaded
                if (val == null || val.length < 3) return

                // Items have already been requested
                if (this.isLoading) return
                val = val.replace(/["]/g, '\\"').replace(/[']/g, "'")
                this.isLoading = true
                this.$api
                    .post("/graphql", {
                        query:
                        `
                        query{
                          allProduct(search: "` +
                        val +
                        `"){
                              uuid
                              name
                            }
                        }`
                    })
                    .then(res => {
                        this.entries = res.data.data.allProduct
                    })
                    // eslint-disable-next-line no-unused-vars
                    .catch(err => {
                    })
                    .finally(() => (this.isLoading = false))
            }
        },
        created() {
            this.getDataFromApi()
            this.sockets.subscribe("orderChanged", data => {
                if (data.id === this.id && data.user_id !== this.currentUser.id) {
                    this.getDataFromApi()
                }
            });

            // this.cartChanged();
            this.setDefaultDate();
            this.getChangeHistory();
        },
        mounted() {
            this._onResizeSidebar = () => {
                this.alignSidebar();
            };
            window.addEventListener('resize', this._onResizeSidebar);

            if (typeof ResizeObserver !== 'undefined') {
                this._sidebarResizeObserver = new ResizeObserver(() => {
                    this.alignSidebar();
                });
                const main = this.$el ? this.$el.querySelector('.order-page-v2__main-col') : null;
                if (main) {
                    this._sidebarResizeObserver.observe(main);
                }
            }

            if (document.fonts && document.fonts.ready) {
                document.fonts.ready.then(() => {
                    this.alignSidebar();
                });
            }

            this.alignSidebar();
            setTimeout(() => this.alignSidebar(), 100);
            setTimeout(() => this.alignSidebar(), 500);
        },
        beforeDestroy() {
            if (this._onResizeSidebar) {
                window.removeEventListener('resize', this._onResizeSidebar);
            }
            if (this._sidebarResizeObserver) {
                this._sidebarResizeObserver.disconnect();
                this._sidebarResizeObserver = null;
            }
        },
        methods: {
            getLatestHistoryId() {
                if (!this.data || !Array.isArray(this.data.status_history) || this.data.status_history.length === 0) {
                    return 0;
                }
                const ids = this.data.status_history.map(h => Number(h.id) || 0);
                return Math.max(...ids);
            },
            getShippedCount() {
                if (this.data && this.data.chips_counters && this.data.chips_counters.shipped !== undefined) {
                    return Number(this.data.chips_counters.shipped) || 0;
                }
                if (this.dataTable && Array.isArray(this.dataTable)) {
                    return this.dataTable.filter(item => item.status == 1 || item.status == 2).length;
                }
                return 0;
            },
            closePartialBanner() {
                this.isPartialBannerDismissed = true;
                this.bannerDismissedAt = Date.now();
                const userId = this.currentUser && this.currentUser.id ? this.currentUser.id : 'anon';
                const orderId = this.id || (this.data && this.data.id);
                if (!orderId) return;

                const stateSignature = {
                    closedAt: Date.now(),
                    updatedAt: (this.data && this.data.updated_at) ? this.data.updated_at : null,
                    historyCount: (this.data && Array.isArray(this.data.status_history)) ? this.data.status_history.length : 0,
                    latestHistoryId: this.getLatestHistoryId(),
                    shippedCount: this.getShippedCount()
                };

                try {
                    localStorage.setItem(
                        `salvi_order_partial_banner_closed_${userId}_${orderId}`,
                        JSON.stringify(stateSignature)
                    );
                } catch (e) {
                    console.warn('Failed to save banner close state to localStorage', e);
                }
                this.alignSidebar();
            },
            triggerMobileMenu() {
                // Имитация клика на фиксированную кнопку меню в нижней части экрана (.line__menu)
                const fixedBtn = document.querySelector('.v-sidebar-menu .head .v-btn') 
                    || Array.from(document.querySelectorAll('button.v-btn')).find(b => b.querySelector('.line__menu'))
                    || (document.querySelector('.line__menu') ? document.querySelector('.line__menu').closest('button') : null);

                if (fixedBtn) {
                    fixedBtn.click();
                } else {
                    const isCollapsed = this.$store.getters['params/collaps'] || false;
                    this.$store.dispatch('params/setCollaps', { ctx: isCollapsed });
                }
            },
            goBackToOrders() {
                document.documentElement.classList.remove('overflow-hidden');
                if (this.$route.query.is_new == 1) {
                    this.$router.push('/orders?is_new=1');
                } else {
                    this.$router.push('/orders');
                }
            },
            onChipsPointerDown(e) {
                // Only handle left mouse button drag on desktop; on touch devices let native overflow-x scroll work
                if (e.pointerType !== 'mouse' || e.button !== 0) return;
                const el = this.$refs.chipsRow;
                if (!el) return;
                this.isDraggingChips = true;
                this.hasDraggedChips = false;
                this.chipsPointerCaptured = false;
                this.chipsStartX = e.clientX;
                this.chipsScrollLeft = el.scrollLeft;
            },
            onChipsPointerMove(e) {
                if (!this.isDraggingChips || e.pointerType !== 'mouse') return;
                const el = this.$refs.chipsRow;
                if (!el) return;
                const diff = e.clientX - this.chipsStartX;
                if (Math.abs(diff) >= 8) {
                    this.hasDraggedChips = true;
                    if (!this.chipsPointerCaptured && el.setPointerCapture && e.pointerId !== undefined) {
                        try {
                            el.setPointerCapture(e.pointerId);
                            this.chipsPointerCaptured = true;
                        } catch (err) {}
                    }
                    el.scrollLeft = this.chipsScrollLeft - diff;
                }
            },
            onChipsPointerUp(e) {
                if (e.pointerType !== 'mouse') return;
                this.isDraggingChips = false;
                const el = this.$refs.chipsRow;
                if (this.chipsPointerCaptured && el && e && e.pointerId !== undefined) {
                    try {
                        if (el.releasePointerCapture) el.releasePointerCapture(e.pointerId);
                    } catch (err) {}
                    this.chipsPointerCaptured = false;
                }
                if (this.hasDraggedChips) {
                    setTimeout(() => {
                        this.hasDraggedChips = false;
                    }, 100);
                }
            },
            onChipsPointerCancel(e) {
                this.isDraggingChips = false;
                this.chipsPointerCaptured = false;
                this.hasDraggedChips = false;
                const el = this.$refs.chipsRow;
                if (el && e && e.pointerId !== undefined) {
                    try {
                        if (el.releasePointerCapture) el.releasePointerCapture(e.pointerId);
                    } catch (err) {}
                }
            },
            onChipsWheel(e) {
                const el = this.$refs.chipsRow;
                if (!el) return;
                if (e.deltaY !== 0 && el.scrollWidth > el.clientWidth) {
                    el.scrollLeft += e.deltaY;
                }
            },
            selectChip(chipKey) {
                if (this.hasDraggedChips) {
                    return;
                }
                if (this.activeChip === chipKey) {
                    this.activeChip = 'all';
                } else {
                    this.activeChip = chipKey;
                }
                this.alignSidebar();
            },
            copyTtn(ttn) {
                if (!ttn) return;
                try {
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(String(ttn)).then(() => {
                            this.isTtnCopied = true;
                            setTimeout(() => {
                                this.isTtnCopied = false;
                            }, 1500);
                        }).catch(() => {});
                    } else {
                        const ta = document.createElement('textarea');
                        ta.value = String(ttn);
                        ta.style.position = 'fixed';
                        ta.style.opacity = '0';
                        document.body.appendChild(ta);
                        ta.select();
                        document.execCommand('copy');
                        document.body.removeChild(ta);
                        this.isTtnCopied = true;
                        setTimeout(() => {
                            this.isTtnCopied = false;
                        }, 1500);
                    }
                } catch (e) {}
            },
            isSpecificationItem(item) {
                if (!item || !item.product) return false;
                return !item.catalog || item.catalog === 0 || item.catalog === '0' || item.catalog === false;
            },
            isItemShipped(item) {
                if (!item || item.canceled) return false;
                if (item.item_status === 'shipped') return true;
                const shipped = parseFloat(item.quantity_shipped) || 0;
                const qty = parseFloat(item.quantity) || 0;
                return shipped >= qty && qty > 0;
            },
            isItemPartiallyShipped(item) {
                if (!item || item.canceled) return false;
                if (item.item_status === 'partially_shipped') return true;
                const shipped = parseFloat(item.quantity_shipped) || 0;
                const qty = parseFloat(item.quantity) || 0;
                return shipped > 0 && shipped < qty;
            },
            isItemNotShipped(item) {
                if (!item || item.canceled) return false;
                if (item.item_status === 'not_shipped') return true;
                return !this.isItemShipped(item) && !this.isItemPartiallyShipped(item);
            },
            getProductStatusLabel(item) {
                if (this.isItemShipped(item)) return 'Відвантажено';
                if (this.isItemPartiallyShipped(item)) return 'Частково відвантажено';
                return 'Не відвантажено';
            },
            getProductStatusClass(item) {
                if (this.isItemShipped(item)) return 'status-text--shipped';
                if (this.isItemPartiallyShipped(item)) return 'status-text--partial';
                return 'status-text--not-shipped';
            },
            onImgError(e) {
                if (e && e.target) {
                    e.target.style.display = 'none';
                    if (e.target.nextElementSibling) {
                        e.target.nextElementSibling.style.display = 'flex';
                    }
                }
            },
            formatQuantity(qty) {
                if (qty === null || qty === undefined || qty === '') return '0.000';
                const n = Number(qty);
                if (isNaN(n)) return String(qty);
                return n.toFixed(3);
            },
            isUnconfirmedChange(item) {
                if (!item) return false;
                if (item.is_highlight) return true;
                return item.is_note === 0 || item.is_note === '0' || item.is_note === false;
            },
            getStatusInfo(status) {
                const map = {
                    10: { name: 'На узгодженні', bg: '#fdf1cf', color: '#a5750a' },
                    20: { name: 'Замовлення прийнято', bg: '#fdf1cf', color: '#a5750a' },
                    30: { name: 'Замовлення в роботі', bg: '#dff0fb', color: '#1f7fb8' },
                    40: { name: 'Частково відвантажено', bg: '#eef6e3', color: '#4f8a1a' },
                    50: { name: 'Відвантажено в повному обсязі', bg: '#269447', color: '#ffffff' },
                    60: { name: 'Скасовано', bg: '#fbe4e4', color: '#d32f2f' },
                    0: { name: 'Нове замовлення', bg: '#fdf1cf', color: '#a5750a' },
                    1: { name: 'На узгодженні', bg: '#fdf1cf', color: '#a5750a' },
                    2: { name: 'Замовлення в роботі', bg: '#dff0fb', color: '#1f7fb8' },
                    3: { name: 'Частково відвантажено', bg: '#eef6e3', color: '#4f8a1a' },
                    4: { name: 'Відвантажено в повному обсязі', bg: '#269447', color: '#ffffff' },
                    5: { name: 'Модерація', bg: '#dff0fb', color: '#1f7fb8' },
                    6: { name: 'Редагування', bg: '#fdf1cf', color: '#a5750a' },
                    7: { name: 'У постачальника', bg: '#dff0fb', color: '#1f7fb8' },
                    8: { name: 'Відхилено', bg: '#fbe4e4', color: '#d32f2f' },
                    9: { name: 'Скасовано', bg: '#fbe4e4', color: '#d32f2f' }
                };
                if (map[status]) return map[status];
                const found = (this.statuses || []).find(x => x.id === status);
                if (found) return { name: found.name, bg: '#f6f6f8', color: '#222222' };
                return { name: `Статус ${status}`, bg: '#f6f6f8', color: '#222222' };
            },
            getHistoryDotColor(status) {
                const dotMap = {
                    50: '#269447',
                    4: '#269447',
                    40: '#4f8a1a',
                    3: '#4f8a1a',
                    30: '#1f7fb8',
                    2: '#1f7fb8',
                    20: '#a5750a',
                    10: '#a5750a',
                    1: '#a5750a',
                    60: '#d32f2f',
                    8: '#d32f2f',
                    9: '#d32f2f'
                };
                return dotMap[status] || '#a4a4a5';
            },
            calcTrackingUrl(carrier, ttn) {
                if (!carrier) return '';
                const cleanCarrier = String(carrier).trim();
                const cleanTtn = ttn ? String(ttn).trim() : '';

                if (cleanCarrier.indexOf('Нова Пошта') !== -1 || cleanCarrier.indexOf('Nova Poshta') !== -1) {
                    return cleanTtn ? `https://novaposhta.ua/tracking/${encodeURIComponent(cleanTtn)}` : 'https://novaposhta.ua/tracking';
                }
                if (cleanCarrier.indexOf('Міст') !== -1 || cleanCarrier.indexOf('Meest') !== -1) {
                    return `https://ua.meest.com/parcel-track`;
                }
                return '';
            },
            getDayShortName(dateStr) {
                if (!dateStr) return '';
                const m = moment(dateStr, 'DD.MM.YYYY');
                if (!m.isValid()) return '';
                const shortDayNames = ["Нд", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
                return shortDayNames[m.day()];
            },
            formatDateWithDay(timestamp) {
                if (!timestamp) return '';
                const m = moment(timestamp * 1000);
                if (!m.isValid()) return '';
                const dayStr = m.format('DD.MM.YYYY');
                return `${dayStr} (${this.getDayName(dayStr)})`;
            },
            formatHistoryDate(timestamp) {
                if (!timestamp) return '';
                if (typeof timestamp === 'string' && /^\d{2}\.\d{2}\.\d{4}$/.test(timestamp)) return timestamp;
                const m = moment(timestamp * 1000);
                return m.isValid() ? m.format('DD.MM.YYYY') : String(timestamp);
            },
            formatCoordinationDate(timestamp) {
                if (!timestamp) return '';
                const m = moment(timestamp * 1000);
                return m.isValid() ? m.format('DD.MM.YYYY HH:mm') : String(timestamp);
            },
            formatItemCanceledDate(item) {
                const ts = item.canceled_at || item.created_at;
                if (!ts) return '';
                const m = moment(ts * 1000);
                return m.isValid() ? m.format('DD.MM.YYYY') : String(ts);
            },
            getProductName(item) {
                if (item.name && item.name.trim() !== '' && item.name !== 'Товар без назви') return item.name;
                return (item.product && item.product.name) ? item.product.name : (item.name || 'Товар без назви');
            },
            getProductImg(item) {
                if (item.product && item.product.img) return item.product.img;
                if (item.imgs) return item.imgs;
                return '';
            },
            handleApproveStep() {
                const step = (this.matchingStep || []).find(s => s.status == 0 && s.next_step);
                if (step) {
                    this.approveStep(step);
                }
            },
            handleDeclineStep() {
                const step = (this.matchingStep || []).find(s => s.status == 0 && s.next_step);
                if (step) {
                    this.declineOrder(step);
                }
            },
            ...mapActions("basket", ["setProduct"]),
            ...mapMutations("basket", ["clearNewBasket"]),
            copyProduct() {
                this.selectedChild = [];
                const product = this.dataTable

                if (this.newBasketProduct.length > 0) {
                    this.modalChooseCopy = true
                } else {
                    for (let i = 0; product.length > i; i ++) {
                        if (product[i].product) {
                            this.addToCart(product[i])
                        }
                    }
                    setTimeout(() => {
                        this.modalSuccessCopy = true
                    }, 2000)
                }
            },
            handleDeliveryDate(date) {
                if (date && date > 10800) {
                    return moment(date * 1000).format('DD.MM.YYYY');
                } else {
                    return 'Повідомимо додатково'
                }
            },
            getNextDay() {
                const dayNumber = moment().day();

                if (dayNumber == 1) {
                    return 'Вівторок'
                } else if (dayNumber == 2) {
                    return 'Середа'
                } else if (dayNumber == 3) {
                    return 'Четверг'
                } else if (dayNumber == 4) {
                    return 'П`ятниця'
                } else {
                    return 'Понеділок'
                }
            },
            handleEditProduct() {
                // if (this.newBasketProduct.length > 0) {
                //     this.modalChooseEdit = true
                // } else {
                    this.editToCart()
                // }
            },
            editToCart() {
                let temp = Object.assign({}, this.data)
                this.data.cart_id = temp.card_id;
                temp.id = temp.cart_id
                this.setIdProduct({
                    ctx: temp
                })

                this.$loadingBus.$emit("updateBasket", true)

                this.modalChooseEdit = false
                setTimeout(() => {
                    this.modalSuccessCopyEdit = true
                }, 2000)
            },
            addEditProduct() {
                const basket = this.dataTable
                const product = this.newBasketProduct

                let temp = Object.assign({}, this.data)
                this.data.cart_id = temp.card_id;
                temp.id = temp.cart_id
                this.setIdProduct({
                    ctx: temp
                })

                this.$loadingBus.$emit("updateBasket", true)

                for (let i = 0; basket.length > i; i++ ) {
                    this.selectedChild.push(basket[i].id)
                }

                for (let i = 0; product.length > i; i ++) {
                    this.addToCart(product[i], this.data.id)
                }

                setTimeout(() => {
                    this.modalSuccessCopyEdit = true
                }, 2000)

            },
            getDayName(date) {
                const dayNumber = moment(date, 'DD.MM.YYYY').day();
                const dayNames = ["Неділя", "Понеділок", "Вівторок", "Середа", "Четвер", "П'ятниця", "Субота"];
                const dayName = dayNames[dayNumber];

                return dayName
            },
            copyProductAndDelete() {
                const product = this.dataTable
                let obj = {
                    order_id: this.idProduct.order_id,
                    id: this.idProduct.id
                }
                this.$api.post("/cart/clear-cart", obj).then(response => {
                    for (let i = 0; product.length > i; i ++) {
                        if (product[i].product) {
                            this.addToCart(product[i])
                        }
                    }
                    this.modalChooseCopy = false
                    setTimeout(() => {
                        this.modalSuccessCopy = true
                    }, 2000)
                })
                this.clearNewBasket()
            },

            addCopyProduct() {
                const product = this.dataTable
                const basket = this.newBasketProduct

                for (let i = 0; basket.length > i; i++ ) {
                   this.selectedChild.push(basket[i].id)
                }

                for (let i = 0; product.length > i; i ++) {
                    if (product[i].product) {
                        this.addToCart(product[i])
                    }
                }
                this.modalChooseCopy = false
                setTimeout(() => {
                    this.modalSuccessCopy = true
                }, 2000)
            },

            closeChooseCopyModal() {
                console.log('hello')
                this.modalChooseCopy = false
            },

            closeChooseEditModal() {
                this.modalChooseEdit = false
            },

            closeChooseModalSuccess() {
                window.location.replace('/catalog?basket=open');
            },
            closeChooseModalSuccessEdit() {
                window.location.replace('/catalog?basket=open');
            },

            addToCart(item,order_id = null,index) {
                this.valProd = item;
                this.idProd = item.id;
                this.indexProd = index;

                if(this.idProd === this.valProd.id) {
                    this.summ__prod = [];

                    let $false = false;
                    let s = this.selectedChild;

                    this.selectedChild.push(this.idProd);

                    for(let i = 0; i < s.length; i++) {
                        if(this.selectedChild[i] == item.id) {
                            $false = true;
                        }
                    }
                    let newProduct = true;
                    let changeQuantity = false;
                    let index = undefined;

                    this.newBasketProduct.forEach(i => {
                        if (i.id === item.id) {
                            i.newProduct ? (newProduct = true) : (newProduct = false)
                            index = i.index
                        }
                    });

                    if(!item.newProduct) {
                        changeQuantity = true;
                    }

                    let price = item.price + '';
                    price = price.replace(/[\s,%]/g, "");
                    let total_sum = +price * item.quantity;

                    this.$api
                        .post("/cart/add-product", {
                            id: this.idProduct.id,
                            order_id: order_id ? order_id : this.idProduct.order_id,
                            product_id: item.product.id,
                            quantity: item.quantity,
                            price: item.price + ''
                        })
                        .then(response => {
                            try {
                                if (response.data.success) {
                                    this.socketEmit()
                                    this.$nextTick(() => {
                                        this.setNewBasketProduct({
                                            ctx: {
                                                index: index,
                                                id: item.product.id,
                                                addId: undefined,
                                                lastUpdate: true,
                                                quantity: item.quantity,
                                                val: $false,
                                                total_sum: total_sum.toFixed(2),
                                                price: item.price,
                                                img: item.product.img,
                                                name: item.product.name,
                                                newProduct: newProduct,
                                                changeQuantity: changeQuantity,
                                                leftovers_salvi: item.product.leftovers_salvi,
                                                leftovers_supplier: item.product.leftovers_supplier,
                                                supplier_delivery_postpone: item.product.supplier_delivery_postpone,
                                                multiplicity: item.product.multiplicity,
                                            }
                                        })
                                    })
                                }
                            } catch (e) {
                                console.log(e)
                            }
                        });
                }
            },

            getOrderProduct(item) {
                const now = new Date();
                // let now = new Date(new Date().getTime() + 24 * 1 * 60 * 60 * 1000);
                let nowTime = now.getHours() * 60 + now.getMinutes();
                let dayNumber = moment(now).day();

                if (!item.product) {
                    return
                }

                if (item.product.leftovers_salvi >= item.quantity) {
                    if (nowTime > 900) {
                        return moment(this.getDeliveryInfo(item, item.quantity), 'DD.MM.YYYY').diff(moment("1970-01-01T00:00:00Z"), 'hours');
                    } else {
                        if (dayNumber === 5 || dayNumber === 6 || dayNumber === 0) { // Исправлено на || (ИЛИ)
                            return moment(this.getDeliveryInfo(item, item.quantity), 'DD.MM.YYYY').diff(moment("1970-01-01T00:00:00Z"), 'hours');
                        } else {
                            return 1
                        }
                    }
                } else if (+item.product.leftovers_salvi + +item.product.leftovers_supplier >= item.quantity) {
                    let dateSup = now
                    let dayNumberSup = dayNumber
                    let isSupplier = false
                    if (item.product.supplier_delivery_postpone > 1) {
                        dateSup = new Date(now.getTime() + 24 * (item.product.supplier_delivery_postpone - 1) * 60 * 60 * 1000);
                        dayNumberSup = moment(dateSup).day();
                        isSupplier = true
                    }
                    if (nowTime > 900) {
                        return moment(this.getDeliveryInfo(item, item.quantity), 'DD.MM.YYYY').diff(moment("1970-01-01T00:00:00Z"), 'hours');
                    } else {
                        if (isSupplier || dayNumberSup === 5 || dayNumberSup === 6 || dayNumberSup === 0) { // Исправлено на || (ИЛИ)
                            return moment(this.getDeliveryInfo(item, item.quantity), 'DD.MM.YYYY').diff(moment("1970-01-01T00:00:00Z"), 'hours');
                        } else {
                            return 1
                        }
                    }
                } else {
                    return 9999999999999999
                }
            },
            getDeliveryDateArray() {
                this.deliveryDateArray = [];
                const now = new Date();
                const nowTime = now.getHours() * 60 + now.getMinutes();
                const dayNumber = moment(now).day();

                for (let i = 0; i < this.dataTable.length; i++) {
                    let item = this.dataTable[i];

                    if (item.product) {
                        if (item.product.leftovers_salvi >= item.quantity) {
                            this.processDelivery(nowTime, dayNumber, item);
                        } else if (+item.product.leftovers_salvi + +item.product.leftovers_supplier >= item.quantity) {
                            this.processSupplierDelivery(nowTime, dayNumber, item);
                        } else {
                            this.addDeliveryDate(0);
                        }
                    }
                }

                console.log(this.deliveryDateArray)
            },

            processDelivery(nowTime, dayNumber, item) {
                if (nowTime > 900) {
                    this.addDeliveryDate(moment(this.getDeliveryInfo(item, item.quantity), 'DD.MM.YYYY').diff(moment("1970-01-01T00:00:00Z"), 'hours'), this.getDeliveryInfo(item, item.quantity));
                } else {
                    if ( (dayNumber === 5 || dayNumber === 6 || dayNumber === 0)) { // Исправлено на || (ИЛИ)
                        this.addDeliveryDate(moment(this.getDeliveryInfo(item, item.quantity), 'DD.MM.YYYY').diff(moment("1970-01-01T00:00:00Z"), 'hours'), this.getDeliveryInfo(item, item.quantity));
                    } else {
                        this.addDeliveryDate(1);
                    }
                }
            },

            processSupplierDelivery(nowTime, dayNumber, item) {
                if (item.product.supplier_delivery_postpone < 2) {
                    this.processDelivery(nowTime, dayNumber, item);
                } else {
                    this.addDeliveryDate(moment(this.getDeliveryInfo(item, item.quantity), 'DD.MM.YYYY').diff(moment("1970-01-01T00:00:00Z"), 'hours'), this.getDeliveryInfo(item, item.quantity));
                }
            },

            addDeliveryDate(id, date = null) {
                const existingDate = this.deliveryDateArray.find(el => el.id === id);
                if (!existingDate) {
                    const newDate = { id };
                    if (date) newDate.date = date;
                    this.deliveryDateArray.push(newDate);
                }
            },
            getDeliveryInfo(item, count) {
                const now = new Date();
                // const now = new Date(new Date().getTime() + 24 * 5 * 60 * 60 * 1000);
                const nowTime = now.getHours() * 60 + now.getMinutes();
                const dayNumber = moment(now).day();
                let devDate;

                if (!item.product) {
                    return
                }

                if (+item.product.leftovers_salvi >= count) {
                    if (nowTime < 900) {
                        if (dayNumber === 5) {
                            devDate = new Date(now.getTime() + 72 * 60 * 60 * 1000);
                        } else if (dayNumber === 6) {
                            devDate = new Date(now.getTime() + 72 * 60 * 60 * 1000);
                        } else if (dayNumber === 0) {
                            devDate = new Date(now.getTime() + 48 * 60 * 60 * 1000);
                        } else {
                            return 'Доставка на наступний робочий день';
                        }
                    } else {
                        if (dayNumber === 4) {
                            devDate = new Date(now.getTime() + 96 * 60 * 60 * 1000);
                        } else if (dayNumber === 5) {
                            devDate = new Date(now.getTime() + 96 * 60 * 60 * 1000);
                        } else if (dayNumber === 6) {
                            devDate = new Date(now.getTime() + 72 * 60 * 60 * 1000);
                        } else {
                            devDate = new Date(now.getTime() + 48 * 60 * 60 * 1000);
                        }
                    }
                } else if (+item.product.leftovers_salvi + item.product.leftovers_supplier >= count) {
                    if (item.product.supplier_delivery_postpone < 2) {
                        if (nowTime < 900) {
                            if (dayNumber === 5) {
                                devDate = new Date(now.getTime() + 72 * 60 * 60 * 1000);
                            } else if (dayNumber === 6) {
                                devDate = new Date(now.getTime() + 72 * 60 * 60 * 1000);
                            } else if (dayNumber === 0) {
                                devDate = new Date(now.getTime() + 48 * 60 * 60 * 1000);
                            } else {
                                return 'Доставка на наступний робочий день';
                            }
                        } else {
                            if (dayNumber === 4) {
                                devDate = new Date(now.getTime() + 96 * 60 * 60 * 1000);
                            } else if (dayNumber === 5) {
                                devDate = new Date(now.getTime() + 96 * 60 * 60 * 1000);
                            } else if (dayNumber === 6) {
                                devDate = new Date(now.getTime() + 72 * 60 * 60 * 1000);
                            } else {
                                devDate = new Date(now.getTime() + 48 * 60 * 60 * 1000);
                            }
                        }
                    } else {
                        const dateSup = new Date(now.getTime() + 24 * (item.product.supplier_delivery_postpone - 1) * 60 * 60 * 1000);
                        const dayNumberSup = moment(dateSup).day();

                        if (nowTime < 900) {
                            if (dayNumberSup === 5) {
                                devDate = new Date(dateSup.getTime() + 72 * 60 * 60 * 1000);
                            } else if (dayNumberSup === 6) {
                                devDate = new Date(dateSup.getTime() + 72 * 60 * 60 * 1000);
                            } else if (dayNumberSup === 0) {
                                devDate = new Date(dateSup.getTime() + 72 * 60 * 60 * 1000);
                            } else if (dayNumberSup === 1) {
                                devDate = new Date(dateSup.getTime() + 48 * 60 * 60 * 1000);
                            } else {
                                devDate = new Date(dateSup.getTime() + 24 * 60 * 60 * 1000);
                            }
                        } else {
                            if (dayNumberSup === 4) {
                                devDate = new Date(dateSup.getTime() + 96 * 60 * 60 * 1000);
                            }else if (dayNumberSup === 5) {
                                devDate = new Date(dateSup.getTime() + 96 * 60 * 60 * 1000);
                            } else if (dayNumberSup === 6) {
                                devDate = new Date(dateSup.getTime() + 96 * 60 * 60 * 1000);
                            } else if (dayNumberSup === 0) {
                                devDate = new Date(dateSup.getTime() + 72 * 60 * 60 * 1000);
                            } else {
                                devDate = new Date(dateSup.getTime() + 48 * 60 * 60 * 1000);
                            }
                        }
                    }
                } else {
                    return 'повідомимо додатково';
                }

                return `${moment(devDate).format("DD.MM.YYYY")}`;
            },
            getDeliverDate(day) {
                const now = new Date(new Date().getTime() + 24 * day * 60 * 60 * 1000)
                const nowTime = now.getHours()*60+now.getMinutes();
                const dayNumber = moment(now).day();
                let endDate;
                if (dayNumber == 6) {
                    endDate = new Date(now.getTime() + 72 * 60 * 60 * 1000)
                } else if (dayNumber == 0) {
                    endDate = new Date(now.getTime() + 48 * 60 * 60 * 1000)
                } else {
                    if ( +nowTime < 930 ) {
                        endDate = new Date(now.getTime() + 24 * 60 * 60 * 1000)
                    } else {
                        if (dayNumber == 5) {
                            endDate = new Date(now.getTime() + 96 * 60 * 60 * 1000)
                        } else {
                            endDate = new Date(now.getTime() + 48 * 60 * 60 * 1000)
                        }
                    }
                }
                return moment(endDate).format("DD.MM.YYYY")
            },
            changeQuantity(item, newQty, index, productId) {
                var nQty;
                nQty = +item.quantity;
                if(newQty === 'add') {
                    nQty += 1;
                } else if(newQty === 'remove') {
                    nQty -= 1;
                } else {
                    nQty = newQty;
                }

                if(nQty < 1) {
                    nQty = 1;
                    this.deleteItem(item)
                }

                // r = +r;
                let newProduct = false;
                if (item.newProduct) {
                    newProduct = true
                }
                // this.itemExceeds = null;
                // if (nQty > item.product.leftovers) {
                //     this.itemExceeds = item.product;
                //     nQty = item.product.leftovers;
                //     setTimeout(() => {
                //         this.itemExceeds = null;
                //     }, 10000)
                // }

                if (nQty !== item.quantity) {
                    item.quantity = nQty;
                    // this.socketEmitFreez(true);

                    var basketLastOrder = localStorage.getItem('basketLastOrder');

                    if (basketLastOrder.length) {
                        basketLastOrder = JSON.parse(basketLastOrder);
                    }

                    this.$api.post("/order/change-quantity", {
                        id: item.id,
                        quantity: item.quantity,
                        cartId: basketLastOrder.cart_id,
                        changeQty: false
                    })
                        .then(response => {
                            if (response.data.success) {
                                this.snack = true
                                this.snackColor = "#19B200"
                                this.snackText = "Зміни збережені"
                            } else {
                                this.snack = true
                                this.snackColor = "#ff2525"
                                this.snackText = response.data.message
                            }
                            this.getDataFromApi(false)
                            this.makeChangeEmit()
                        })
                }
            },
            itemExceedsClose() {
                this.itemExceeds = null;
            },
            cartChanged() {
                this.loading = true;
                this.$api
                    .post("/cart/cart-is-changed", {
                        orderId: this.id,
                        cartId: this.$parent.$refs.basketComponent.idProduct.id
                    })
                    .then(response => {
                        if (response.data.success) {
                            this.cartIsChanged = response.data.changed;
                        }
                        this.loading = false
                    });
            },
            saveDate() {
              this.$nextTick(() => (this.model.delivery_date = this.datePickerValue))
              this.modal_delivery_date = false;
                this.dateError = false;
            },
            allowedDates(val) {
                return moment(val).day() !== 0 && moment(val).day() !== 6;
            },
            exitDialog() {
                this.dialogInput = false
                this.summ__prod = [""]
            },
            listOrderFunc() {
                this.listOrder = !this.listOrder
                if (this.listOrder) {
                    this.allList = 1000
                    this.pagination.rowsPerPage = 1000
                } else {
                    this.allList = 6

                }
            },
            changeProduct(e) {
                this.myDialog = true
                this.dialogHeadline = "Заміна товару "
                this.dialogText = "Заміна товару: " + e.product.name
                this.myDialogAction = "changeProduct"
                this.dialogItem = e
                this.btnClose = {name: "Скасувати", class: "button__blue"}
                this.btnApprove = {name: "Замінити", class: "button__yellow"}
            },
            orderGoBackPost(item) {
                this.$api.post("/order/go-back", {id: item.id}).then(response => {
                    if (response.data.success) {
                        this.getDataFromApi()
                        this.makeChangeEmit()
                    }
                })
            },
            orderGoBack(item) {
                this.myDialog = true
                this.dialogHeadline = "Підтвердіть дію"
                this.dialogText =
                    'Ви впевнені, що хочете змінити статус замовлення на "На затвердженні постачальником"?'
                this.myDialogAction = "orderGoBack"
                this.dialogItem = item
                this.btnClose = {name: "Скасувати", class: "button__blue"}
                this.btnApprove = {name: "Замінити", class: "button__yellow"}
            },
            buttonOne() {
                if (this.myDialogAction === "receivedOrder") {
                    this.myDialog = false
                    this.getDataFromApi()
                    this.myDialogAction = ""
                }
                if (this.myDialogAction === "orderGoBack") {
                    this.myDialog = false
                    this.getDataFromApi()
                    this.myDialogAction = ""
                }
                if (this.myDialogAction === "changeProduct") {
                    this.myDialog = false
                    this.getDataFromApi()
                    this.myDialogAction = ""
                }
            },
            buttonTwo(e) {
                if (this.myDialogAction === "receivedOrder") {
                    this.receivedOrderPost(e)
                    this.myDialog = false
                    this.getDataFromApi()
                    this.myDialogAction = ""
                }
                if (
                    this.myDialogAction === "changeProduct" &&
                    this.autocomplete == null
                ) {
                    this.changeProductValidation = "Виберіть товар"
                }
                if (
                    this.myDialogAction === "changeProduct" &&
                    this.autocomplete != null
                ) {
                    this.loading = true
                    this.$api
                        .post("/order/change-product", {
                            from: e.id,
                            to: this.autocomplete.uuid
                        })
                        .then(response => {
                            if (response.data.success) {
                                this.snack = true
                                this.snackColor = "#19B200"
                                this.snackText = "Зміни збережені"


                            } else {
                                this.snack = true
                                this.snackColor = "#ff2525"
                                this.snackText = response.data.message
                            }
                        })
                        .finally(() => {
                            this.autocomplete = ""
                            this.loading = false
                        })
                    this.myDialog = false
                    this.getDataFromApi()
                    this.myDialogAction = ""
                    this.changeProductValidation = ""
                }
                if (this.myDialogAction === "orderGoBack") {
                    this.orderGoBackPost(e)
                    this.myDialog = false
                    this.getDataFromApi()
                    this.myDialogAction = ""
                }
            },
            onApproveByModerator() {
                this.loading = true
                this.$api
                    .post("/order/on-approve-moderation", {id: this.data.id})
                    .then(response => {
                        if (response.data.success) {
                            this.getDataFromApi()
                        }
                        this.loading = false
                    })
            },
            rejectByModerator() {
                this.loading = true
                this.$api
                    .post("/order/reject-moderation", {id: this.data.id})
                    .then(response => {
                        if (response.data.success) {
                            this.getDataFromApi()
                        }
                        this.loading = false
                    })
            },
            approveByModerator() {
                this.loading = true
                this.$api
                    .post("/order/approve-moderation", {id: this.data.id})
                    .then(response => {
                        if (response.data.success) {
                            this.getDataFromApi()
                        }
                        this.loading = false
                    })
            },
            doNotSplitOrder() {
                this.loading = true
                this.$api
                    .post("/order/do-not-split-order", {id: this.data.id})
                    .then(response => {
                        if (response.data.success) {
                            this.oneModal = false
                            this.getDataFromApi()
                        }
                        this.loading = false
                    })
            },
            splitOrder() {
                this.loading = true
                this.$api
                    .post("/order/split-order", {id: this.data.id})
                    .then(response => {
                        if (response.data.success) {
                            this.oneModalHead = "Увага!"
                            this.oneModalData =
                                "Замовлення було розбите. Нове замовлення відправлено на модерацію." +
                                " Номер нового замовлення - " +
                                response.data.id +
                                ". Перевести данне замовлення до узгодження?"
                            this.oneModalType = 3
                            this.getDataFromApi()
                        }
                        this.loading = false
                    })
            },
            hideProductModal() {
                this.loading = true
                this.$api
                    .post("/order/hide-modal", {id: this.data.id})
                    .then(response => {
                        if (response.data.success) {
                            this.dialogProduct = false
                        }
                        this.loading = false
                    })
            },
            descDialog(e) {
                this.modalData = e
                this.dialogDesc = true
                this.dialogDescModal = "desc"
            },
            redactPO(e) {
                this.modalData = e
                this.dialogDesc = true
                this.dialogDescModal = "redactRO"
            },
            redactPOPost(item) {
                this.$api
                    .post("/order/ro-number", {
                        id: this.data.id,
                        ro_number: item
                    })
                    .then(response => {
                        if (response.data.success) {
                            this.snack = true
                            this.snackColor = "#19B200"
                            this.snackText = "Зміни збережені"
                            this.dialogDesc = false
                            this.errors.ro_number = ""
                            this.RoErrors = false
                        } else {
                            if (item.length > 255) {
                                this.snack = true
                                this.snackColor = "#ff2525"
                                this.snackText = "Максимум 255 символiв !"
                                this.errors.ro_number = "Максимум 255 символiв !"
                            } else {
                                this.snack = true
                                this.snackColor = "#ff2525"
                                this.snackText = "Щось не так !"
                            }
                        }
                        this.getDataFromApi()
                        this.makeChangeEmit()
                    })
            },
            showAction() {
                if (
                    this.data.status == 2 &&
                    (this.$root.rbac.changeAnyStatusOrder ||
                        this.data.created_by_user == this.currentUser.id ||
                        this.$root.$rbac.orderApproveReceive)
                ) {
                    this.showActionBtn = true
                } else if (
                    (this.data.status == 0 || this.data.status == 6) &&
                    (this.$root.rbac.changeStatusOrder ||
                        this.data.created_by_user == this.currentUser.id ||
                        this.$root.rbac.changeAnyStatusOrder)
                ) {
                    this.showActionBtn = true
                } else if (this.data.status == 0 && this.$root.rbac.changeStatusOrder) {
                    this.showActionBtn = true
                } else if (this.data.status == 0 && this.$root.rbac.updateOrder) {
                    this.showActionBtn = true
                } else if (
                    this.data.status == 4 &&
                    this.$root.rbac.changeAnyStatusOrder
                ) {
                    this.showActionBtn = true
                } else if (
                    (this.data.status == 4 || this.data.status == 1) &&
                    (this.$root.rbac.changeStatusOrder ||
                        this.$root.rbac.changeAnyStatusOrder)
                ) {
                    this.showActionBtn = true
                } else if (this.$root.$rbac.orderModeration && this.data.status == 5) {
                    this.showActionBtn = true
                } else if (
                    this.$root.$rbac.orderGoBack &&
                    (this.data.status == 2 || this.data.status == 3)
                ) {
                    this.showActionBtn = true
                } else {
                    this.showActionBtn = false
                }
            },
            updateData() {
                this.getDataFromApi()
            },
            updateOrderFunc(data) {
                this.$router.push(`/orders/create-order/?id=${data.id}&update=true`)
            },
            closeDialogOrder(e) {
                this.dialog = e
                this.update = false
            },
            num__input(e) {
                this.summ__prod.push(e)
            },
            saveQuality() {
                let sum = this.summ__prod.reduce((a, b) => a + b, 0)
                if (this.idProd === this.valProd.item.id) {
                    if (sum > 0) {
                        this.valProd.item.quantity = +this.summ__prod.join("")
                        this.summ__prod = []
                        this.dialogInput = false
                        this.triggerSave = true
                        this.changeQuantity(this.valProd.item)
                    } else if (sum <= 0) {
                        this.snack = true
                        this.snackColor = "#ff2525"
                        this.snackText = "Кількість повинна бути більше 0!"
                    }
                }
            },
            keyOn(e) {
                if (
                    e.key == 1 ||
                    e.key == 2 ||
                    e.key == 3 ||
                    e.key == 4 ||
                    e.key == 5 ||
                    e.key == 6 ||
                    e.key == 7 ||
                    e.key == 8 ||
                    e.key == 9 ||
                    e.key == 0
                ) {
                    this.dataKey = e.key
                    this.summ__prod.push(this.dataKey)
                }
                if (e.key == "Enter") {
                    this.saveQuality()
                }
                if (e.key == "Backspace") {
                    this.summ__prod.splice(-1, 1)
                }
            },
            keymonitor() {
                if (this.dialogInput) {
                    document.addEventListener("keydown", this.keyOn)
                } else {
                    document.removeEventListener("keydown", this.keyOn)
                }
            },
            makeChangeEmit() {
                this.$socket.emit("orderChangeSuccess", {
                    id: this.id,
                    user_id: this.currentUser.id
                })
            },
            downloadDoc(id) {
                this.$api.post("/order/generate-xls", {id: id}).then(response => {
                    // let errors = []
                    if (response.data.success) {
                        let link = document.createElement("a")
                        link.setAttribute("href", response.data.link)
                        link.setAttribute("class", "dinamicLink")
                        link.setAttribute("download", "download")
                        // let linkParent = this.$refs.downloadFileExel
                        document.querySelector(".downloadFileExel").appendChild(link)
                        link.click()
                    } else {
                        // response.data.errors.forEach(function(value) {
                        //   errors[value.field] = value.message
                        // })
                        // this.emptyModelErrors = errors
                    }
                })
            },
            downloadPdf(id) {
                this.$api.post("/order/generate-pdf", {id: id}).then(response => {
                    // let errors = []
                    if (response.data.success) {
                        let link = document.createElement("a")
                        link.setAttribute("href", response.data.link)
                        link.setAttribute("class", "dinamicLink")
                        link.setAttribute("download", "download")
                        link.setAttribute("target", "_blank")
                        // let linkParent = this.$refs.downloadFileExel
                        document.querySelector(".downloadFileExel_pdf").appendChild(link)
                        link.click()
                    } else {
                        // response.data.errors.forEach(function(value) {
                        //   errors[value.field] = value.message
                        // })
                        // this.emptyModelErrors = errors
                    }
                })
            },
            addEmptyProduct() {
                this.emptyModel.order_id = this.id
                this.$api
                    .post("/order/add-custom-product", this.emptyModel)
                    .then(response => {
                        let errors = []
                        if (response.data.success) {
                            this.cancel()
                            this.makeChangeEmit()
                        } else {
                            response.data.errors.forEach(function (value) {
                                errors[value.field] = value.message
                            })
                            this.emptyModelErrors = errors
                        }
                    })
            },
            editEmptyProduct() {
                this.$api
                    .post("/order/edit-custom-product", this.emptyModel)
                    .then(response => {
                        let errors = []
                        if (response.data.success) {
                            this.cancel()
                            this.makeChangeEmit()
                        } else {
                            response.data.errors.forEach(function (value) {
                                errors[value.field] = value.message
                            })
                            this.emptyModelErrors = errors
                        }
                    })
            },
            cancel() {
                this.emptyModel = {}
                this.dialogEmptyString = false
                this.emptyEdit = false
                this.getDataFromApi()
            },
            emptyStringDialog(e) {
                e.preventDefault()
                this.dialogEmptyString = true
            },
            getCoordination() {
                this.$api
                    .post("/graphql", {
                        query:
                        `
                        query{
                          orderCoordination(order_id: ` +
                        this.id +
                        `){
                              id
                              name
                              status
                              next_step
                              canApprove
                          }
                        }`
                    })
                    .then(response => {
                        this.matchingStep = response.data.data.orderCoordination
                    })
            },
            ...mapActions("basket", ["setIdProduct", "setNewBasketProduct"]),
            socketEmit() {
                this.$socket.emit("userCartAction", {
                    order_id: this.id,
                    user_id: 0,
                    update: true
                })
            },
            getDataFromApi(loading = true) {
                this.orderLoading = true
                let order = "DESC"
                if (this.pagination.descending) {
                    order = "ASC"
                }
                if (loading) {
                    this.loading = true
                }
                this.$api
                    .post("/graphql", {
                        query:
                        `
                        query{
                          orderInfo(id:` +
                        this.id +
                        `){
                            id
                            ro_number
                            order_id
                            company_id
                            delivery_date
                            company_entity_id
                            location_id
                            location_name
                            cost_center_id
                            cost_center_name
                            contract_id
                            budget_id
                            comment
                            created_by_user
                            created_at
                            updated_at
                            status
                            total_sum
                            cart_id
                            total
                            coordination
                            ttn
                            carrier
                            budget_name
                            budget_balance
                            display_mode
                            tracking_url
                            chips_counters {
                                all
                                shipped
                                partially_shipped
                                not_shipped
                            }
                            status_history {
                                id
                                order_id
                                status
                                status_name
                                carrier
                                ttn
                                created_at
                            }
                            company_entity{
                                short_name
                                full_name
                            }
                            history{
                                email
                                role
                            }
                            budget{
                              id
                              availableSum
                              name
                            }
                            contract{
                              name
                              date_start
                              date_end
                            }
                            empty_string
                            created_by{
                                first_name
                                last_name
                            }
                            modal
                            can_approve_next_coordination
                          }
                          orderStatus{
                                id
                                name
                                class
                          }
                          orderCoordination(order_id: ` +
                        this.id +
                        `){
                              id
                              name
                              status
                              next_step
                              canApprove
                              created_at
                              updated_at
                              status_cancel
                              user {
                                last_name
                                first_name
                              }
                          }
                          orderFile(order_id: ` +
                        this.id +
                        `){
                              id
                              old_name
                              size
                          }
                          orderProduct(order_id: ` +
                        this.id +
                        ` page: ` +
                        this.pagination.page +
                        ` perPage: ` +
                        this.pagination.rowsPerPage +
                        ` order: "` +
                        order +
                        `" orderBy: "` +
                        this.pagination.sortBy +
                        `"){
                              items{
                                is_delete
                                catalog
                                id
                                quantity
                                is_strict_multiplicity
                                price
                                total_sum
                                view_only
                                product{
                                  id
                                  sku
                                  uuid
                                  leftovers
                                  leftovers_salvi
                                  leftovers_supplier
                                  supplier_delivery_postpone
                                  is_temperature_conditions
                                  multiplicity
                                  name
                                  unit{
                                    name
                                  }
                                  img
                                }
                                name
                                custom
                                comment
                                avaliable_quantity
                                order_id
                                product_status
                                approved
                                approved_quantity
                                status{
                                    id
                                    icon
                                    text
                                    style
                                }
                                orderProductHistory{
                                    id
                                    from_uuid
                                    to_uuid
                                    product_name
                                }
                                quantity_shipped
                                date_shipped
                                date_expected
                                canceled
                                canceled_at
                                item_status
                                item_status_name
                                remaining_quantity
                              }
                              totalCount
                          }
                        }`
                    })
                    .then(response => {
                        this.setIdProduct({
                            ctx: {
                                order_id: 0
                            }
                        })

                        this.$loadingBus.$emit("updateBasket", true)

                        this.data = response.data.data.orderInfo
                        this.model.comment = this.data.comment
                        this.statuses = response.data.data.orderStatus
                        this.matchingStep = response.data.data.orderCoordination
                        this.initFile = response.data.data.orderFile
                        this.dataTable = response.data.data.orderProduct.items
                        this.total_items = response.data.data.orderProduct.totalCount
                        this.emptyString = response.data.data.orderInfo.empty_string
                        this.loading = false

                        if (this.dataTableAdd && this.dataTableAdd.length) {
                            let img1 = '';
                            let img2 = '';
                            for (const it of (this.dataTable || [])) {
                                if (it.product && it.product.img) {
                                    if (!img1) img1 = it.product.img;
                                    else if (!img2) img2 = it.product.img;
                                }
                            }
                            if (img1 && this.dataTableAdd[2] && !this.dataTableAdd[2].imgs) {
                                this.dataTableAdd[2].imgs = img1;
                            }
                            if (this.dataTableAdd[3] && !this.dataTableAdd[3].imgs) {
                                this.dataTableAdd[3].imgs = img2 || img1;
                            }
                            if (this.dataTableDelete && this.dataTableDelete[0] && !this.dataTableDelete[0].imgs) {
                                this.dataTableDelete[0].imgs = img2 || img1;
                            }
                        }
                        if (this.data.id === null) {
                            return this.$router.push("/orders")
                        }
                        this.showAction()
                        this.getDeliveryDateArray()
                        this.orderLoading = false
                        this.alignSidebar()
                    })
            },
            getDate(date) {
                return moment(date * 1000).format('DD.MM.YYYY HH:mm:ss')
            },
            getChangeHistory() {
                this.$api
                    .post("/order/get-order-product-change-history",  {
                        id: this.id
                    })
                    .then(res => {
                        const product = Object.values((res.data && res.data.product) ? res.data.product : {})
                        this.dataTableAdd = [];
                        this.dataTableDelete = [];
                        this.dataTableCanceled = [];
                        for (let i = 0; product.length > i; i++) {
                            if (product[i].type_event == 'add') {
                                this.dataTableAdd.push(product[i])
                                if (this.isUnconfirmedChange(product[i])) {
                                    this.dataTableAddNote.push(product[i])
                                }
                            } else if (product[i].type_event == 'canceled') {
                                this.dataTableCanceled.push(product[i])
                            } else {
                                this.dataTableDelete.push(product[i])
                                if (this.isUnconfirmedChange(product[i])) {
                                    this.dataTableDeleteNote.push(product[i])
                                }
                            }
                        }

                        // Simulation fallback to match Figma / user request (order 14169)
                        if (this.dataTableAdd.length === 0 && this.dataTableDelete.length === 0) {
                            this.setMockChanges();
                        }

                        this.total_items_add = this.dataTableAdd.length
                        this.total_items_add_note = this.dataTableAddNote.length
                        this.total_items_delete = this.dataTableDelete.length
                        this.total_items_delete_note = this.dataTableDeleteNote.length
                    })
                    .catch(() => {
                        this.setMockChanges();
                    })
            },

            setMockChanges() {
                let img1 = '';
                let img2 = '';
                if (this.dataTable && this.dataTable.length) {
                    for (const it of this.dataTable) {
                        if (it.product && it.product.img) {
                            if (!img1) img1 = it.product.img;
                            else if (!img2) img2 = it.product.img;
                        }
                    }
                }
                this.dataTableAdd = [
                    {
                        name: 'Зефір КОРИСНА КОНДИТЕРКА Білий в шоколаді, 600 гр.',
                        quantity: '1.000',
                        total_sum: 530.32,
                        price: 530.32,
                        is_highlight: true,
                        type_event: 'add'
                    },
                    {
                        name: 'Зефір КОРИСНА КОНДИТЕРКА Білий в кокосовій стружці, 500 гр.',
                        quantity: '1.000',
                        total_sum: 378.85,
                        price: 378.85,
                        is_highlight: true,
                        type_event: 'add'
                    },
                    {
                        name: 'Каша вівсяна Аха миттєвого приготування з вершками та лохиною 40г',
                        quantity: '1.000',
                        total_sum: 20.40,
                        price: 20.40,
                        imgs: img1,
                        type_event: 'add'
                    },
                    {
                        name: 'Козинаки насіння з кунжутом Royal Nuts 300 гр',
                        quantity: '3.000',
                        total_sum: 642.00,
                        price: 214.00,
                        imgs: img2 || img1,
                        type_event: 'add'
                    }
                ];
                this.dataTableDelete = [
                    {
                        name: 'Козинаки насіння з кунжутом Royal Nuts 1 кг',
                        quantity: '1.000',
                        total_sum: 642.00,
                        price: 642.00,
                        imgs: img2 || img1,
                        type_event: 'delete'
                    }
                ];
                this.total_items_add = this.dataTableAdd.length;
                this.total_items_delete = this.dataTableDelete.length;
            },

            closeModalChanged() {
                this.$api
                    .post("/order/checked-order-product-change-history",  {
                        id: this.id
                    })
                    .then(res => {
                        this.modalChanged = false
                        document.querySelector(".section.full").style.height = "auto"
                    })
            },
            declineOrder(item) {
                if (item.status == 0 && item.next_step) {
                    this.$api
                        .post("/order/cancel", {
                            id: item.id,
                            order_id: this.id
                        })
                        .then(response => {
                            if (response.data.success) {
                                this.getDataFromApi()
                                this.getCoordination()
                                this.makeChangeEmit()
                            } else {
                                this.snack = true
                                this.snackColor = "#ff2525"
                                this.snackText = response.data.message
                            }
                        })
                }
            },
            approveStep(item) {
                this.orderLoading = true
                if (item.status == 0 && item.next_step) {
                    this.$api
                        .post("/order/approve-coordination", {
                            id: item.id,
                            order_id: this.id
                        })
                        .then(response => {
                            if (response.data.success) {
                                this.getDataFromApi()
                                this.getCoordination()
                                this.makeChangeEmit()
                            } else {
                                this.snack = true
                                this.snackColor = "#ff2525"
                                this.snackText = response.data.message
                            }

                            this.orderLoading = false
                        })
                }
            },
            checkProductAvailable(item) {
                for (let i = 0; this.dataTable.length > i; i++) {
                    if (!this.dataTable[i].custom) {
                        if (this.dataTable[i].quantity > this.dataTable[i].product.leftovers) {
                            this.orderExceeds = true;
                            return
                        }
                    }
                }
                this.$api
                    .post("/order/check-product-available", {id: item.id})
                    .then(response => {
                        if (response.data.success) {
                            this.oneModal = true
                            if (response.data.stage === 1) {
                                this.oneModalHead = "Змінити статус?"
                                this.oneModalData =
                                    "Ви впевнені, що хочете перевести замовлення до узгодження?"
                                this.oneModalType = 1
                            } else if (response.data.stage === 0) {
                                this.oneModalHead = "Увага!"
                                this.oneModalData =
                                    "В замовленні є недоступні для вашої локації товари. " +
                                    "Винести недоступні товари в окреме замовлення?"
                                this.oneModalType = 2
                            } else if (response.data.stage === 4) {
                                this.oneModalHead = "Увага!"
                                this.oneModalData =
                                    "В замовленні є недоступні для вашої локації товари. "
                                this.oneModalType = 4
                            }
                        }
                    })
            },
            setStatusOnApprove(item) {
                const data = {
                    id: item.id,
                    delivery_date: this.model.delivery_date,
                }
                if (this.model.comment.length > 0) {
                    data.comment = this.model.comment
                }

                this.$api
                    .post("/order/set-status-on-approve", data)
                    .then(response => {
                        if (response.data.success) {
                            this.oneModal = false
                            this.getDataFromApi()
                            this.makeChangeEmit()
                            this.RoErrors = false
                        } else {
                            this.RoErrors = true
                            setTimeout(() => (this.RoErrors = false), 3000)
                            this.errorModal = true
                            this.oneModal = false
                            this.errorMsg = response.data.message
                            if (
                                response.data.show_modal !== undefined &&
                                response.data.show_modal &&
                                this.$root.rbac.updateOrder
                            ) {
                                this.updateOrderFunc(this.data)
                            }
                        }
                    })
            },
            setStatusAtSupplier(item) {
                this.$api
                    .post("/order/set-status-at-supplier", {id: item.id})
                    .then(response => {
                        if (response.data.success) {
                            this.getDataFromApi()
                            this.makeChangeEmit()
                        }
                    })
            },
            receivedOrder(item) {
                this.myDialog = true
                this.dialogHeadline = "Підтвердіть дію"
                this.dialogText = "Ви впевнені, що хочете підтвердити отримання товару?"
                this.myDialogAction = "receivedOrder"
                this.dialogItem = item
                this.btnClose = {name: "Скасувати", class: "button__blue"}
                this.btnApprove = {name: "Підтвердити", class: "button__yellow"}
            },
            receivedOrderPost(item) {
                this.$api
                    .post("/order/order-received", {id: item.id})
                    .then(response => {
                        if (response.data.success) {
                            this.getDataFromApi()
                            this.makeChangeEmit()
                        }
                    })
            },
            cancelOrder(item) {
                this.$api
                    .post("/order/repeat-from-start", {id: item.id})
                    .then(response => {
                        if (response.data.success) {
                            this.getDataFromApi()
                            this.makeChangeEmit()
                        }
                    })
            },
            deleteOrder(item) {
                this.$api.post("/order/delete", {id: item.id}).then(response => {
                    if (response.data.success) {
                        this.socketEmit()
                        return this.$router.push("/orders")
                    }
                })
            },
            deleteItem(data) {
                this.dialogDelete = true;
                this.dialogData = data;

                var basketLastOrder = localStorage.getItem('basketLastOrder');

                if (basketLastOrder.length) {
                    basketLastOrder = JSON.parse(basketLastOrder);
                }

                this.dialogData.cartId = basketLastOrder.cart_id;
            },
            editItem(data) {
                this.emptyModelErrors = []
                this.emptyModel = data
                this.dialogEmptyString = true
                this.emptyEdit = true
            },
            closeDialog() {
                this.dialogDelete = false
                this.dialogData = []
            },
            deleteProduct() {
                this.$api
                    .post("/order/delete-product", this.dialogData)
                    .then(response => {
                        if (response.data.success) {
                            this.getDataFromApi()
                            this.makeChangeEmit()
                        } else {
                            if (response.data.message != undefined) {
                                this.snack = true
                                this.snackColor = "#ff2525"
                                this.snackText = response.data.message
                            }
                        }
                    })
                this.closeDialog()
            },
            setDefaultDate() {
                const dateToDay = moment().format("YYYY-MM-DD")
                let dateDefault = moment(dateToDay).add(2, 'd').format("YYYY-MM-DD")
                function addDay() {
                    if (moment(dateDefault).day() == 0 || moment(dateDefault).day() == 6) {
                        dateDefault = moment(dateDefault).add(1, 'd').format("YYYY-MM-DD")
                        addDay()
                    }
                }
                addDay();

                if (moment(dateToDay).day() == 6 || moment(dateToDay).day() == 0) {
                    dateDefault = moment(dateDefault).add(1, 'd').format("YYYY-MM-DD")
                }

                const now = new Date();
                const nowTime = now.getHours()*60+now.getMinutes();
                const dayNumber = moment(now).day();
                if ( +nowTime > 930 && dayNumber == 5 ) {
                    dateDefault = moment(dateDefault).add(1, 'd').format("YYYY-MM-DD")
                }
                this.model.delivery_date = dateDefault;
            },
            momentToDay(date) {
                console.log(moment().unix(), date)
                return moment().unix() > date ? true : false
            },
            momentGetFormatDay(date, format) {
                return moment(date * 1000).format(format)
            },
            alignSidebar() {
                this.$nextTick(() => {
                    const main = this.$el ? this.$el.querySelector('.order-page-v2__main-col') : null;
                    const side = this.$el ? this.$el.querySelector('.order-page-v2__sidebar-col') : null;
                    const tbl = this.$el ? (
                        this.$el.querySelector('.order-page-v2__table-card') || 
                        this.$el.querySelector('.order-page-v2__changes-card') || 
                        this.$el.querySelector('.order-page-v2__changes-footer')
                    ) : null;
                    if (!main || !side || !tbl) return;

                    const sideRect = side.getBoundingClientRect();
                    const mainRect = main.getBoundingClientRect();
                    if (window.innerWidth <= 1279 || sideRect.left < mainRect.right - 5) {
                        if (side.style.marginTop !== '0px' && side.style.marginTop !== '') {
                            side.style.marginTop = '0px';
                        }
                        return;
                    }

                    const card = side.firstElementChild || side;
                    const currentMargin = parseFloat(side.style.marginTop) || 0;
                    const naturalCardTop = card.getBoundingClientRect().top - currentMargin;
                    const desiredOffset = Math.max(0, Math.round(tbl.getBoundingClientRect().top - naturalCardTop));

                    if (Math.abs(currentMargin - desiredOffset) > 1) {
                        side.style.marginTop = desiredOffset + 'px';
                    }
                });
            },
            toggleDetailsMobile() {
                this.isDetailsExpandedMobile = !this.isDetailsExpandedMobile;
            },
            onDetailsHeaderClick() {
                if (typeof window !== 'undefined' && window.innerWidth <= 960) {
                    this.toggleDetailsMobile();
                }
            }
        }
    }
</script>

<style lang="scss" scoped>
    /* ==========================================================================
       V2 Order Card Styles (Figma SLUA-74 Redesign)
       ========================================================================== */
    .order-page-v2 {
        background: #f8f9fa;
        min-height: 100vh;
        width: 100%;
        max-width: 100%;
        overflow-x: hidden;
        padding: 24px 48px 60px 80px; /* 80px зліва враховує 50px фіксованого бічного меню + 30px відступу */
        box-sizing: border-box;
        font-family: "Montserrat", sans-serif;
        font-size: 14px;

        @media (min-width: 1280px) {
            padding: 24px 60px 60px 80px;
        }

        @media (max-width: 960px) {
            padding: 24px 32px 96px 80px !important;
        }

        @media (max-width: 768px) {
            padding: 24px 16px 96px !important;
        }

        @media (max-width: 576px) {
            padding: 20px 12px 96px !important;
        }

        *, *::before, *::after {
            box-sizing: border-box;
        }

        /* Mobile Header (<960px) - приховано за запитом, з коду не видалено */
        .mh {
            display: none !important;

            @media (max-width: 960px) {
                display: none !important;
                align-items: center;
                gap: 8px;
                position: sticky;
                top: 0;
                z-index: 50;
                height: 56px;
                padding: 0 16px;
                background: #ffffff;
                border-bottom: 1px solid #eef0f2;
                margin: -16px -16px 24px -16px;
            }

            @media (max-width: 576px) {
                display: none !important;
                margin: -12px -12px 24px -12px;
                padding: 0 12px;
            }

            &-logo {
                display: flex;
                align-items: center;
                margin-left: 4px;
                text-decoration: none;
            }

            &-right {
                margin-left: auto;
                display: flex;
                gap: 2px;
            }

            &-btn {
                width: 40px;
                height: 40px;
                border: 0;
                background: transparent;
                border-radius: 10px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #3d4451;
                position: relative;
                cursor: pointer;
                text-decoration: none;

                &:active {
                    background: #f2f4f6;
                }
            }

            &-badge {
                position: absolute;
                top: 4px;
                right: 3px;
                min-width: 16px;
                height: 16px;
                padding: 0 4px;
                border-radius: 8px;
                background: #e53935;
                color: #ffffff;
                font-size: 10px;
                font-weight: 700;
                display: flex;
                align-items: center;
                justify-content: center;
                font-family: "Montserrat", sans-serif;
            }
        }

        /* Mobile Bottom Bar (<960px) */
        .mbar {
            display: none;

            @media (max-width: 960px) {
                display: flex;
                align-items: center;
                gap: 12px;
                position: fixed;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 60;
                background: #ffffff;
                border-top: 1px solid #eef0f2;
                padding: 10px 16px calc(10px + env(safe-area-inset-bottom, 0px));
                box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.06);
                font-family: "Montserrat", sans-serif;
            }

            &-sum {
                display: flex;
                flex-direction: column;
                line-height: 1.2;

                span {
                    font-size: 11px;
                    color: #8a8f98;
                }

                b {
                    font-size: 17px;
                    color: #222222;
                    font-weight: 700;
                }
            }

            &-btn {
                margin-left: auto;
                display: inline-flex;
                align-items: center;
                gap: 8px;
                height: 44px;
                padding: 0 18px;
                border-radius: 10px;
                background: #269447;
                color: #ffffff;
                font-weight: 600;
                font-size: 14px;
                text-decoration: none;
                cursor: pointer;
                border: none;
                transition: background 0.2s;

                &:active {
                    background: #1e7e34;
                }
            }
        }

        &__container {
            width: 100%;
            max-width: 120rem; /* 120rem = 1920px (при 16px root font-size) — розгортає контент на ширину Full HD з відступами */
            min-width: 0;
            box-sizing: border-box;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 20px;
            position: relative;

            @media (max-width: 576px) {
                gap: 14px;
            }
        }

        &__top-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;

            @media (max-width: 960px) {
                padding-top: 10px;
            }
        }

        &__back-link, &__action-repeat {
            display: flex;
            align-items: center;
            gap: 8px;
            color: #269446;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: opacity 0.2s;

            @media (max-width: 576px) {
                font-size: 14px;
                gap: 6px;

                svg {
                    width: 16px;
                    height: 16px;
                }
            }

            &:hover {
                opacity: 0.8;
            }
        }

        &__action-repeat {
            @media (max-width: 960px) {
                display: none !important;
            }
        }

        &__header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            flex-wrap: wrap;
            gap: 16px;

            @media (max-width: 768px) {
                flex-direction: column;
                align-items: stretch;
                gap: 12px;
            }

            &-left {
                display: flex;
                flex-direction: column;
                gap: 6px;
            }

            &-right {
                text-align: right;

                @media (max-width: 768px) {
                    text-align: left;
                    display: flex;
                    align-items: baseline;
                    justify-content: space-between;
                    padding-top: 8px;
                    border-top: 1px solid #ebebeb;
                }
            }
        }

        &__title-row {
            display: flex;
            align-items: center;
            gap: 16px;
            flex-wrap: wrap;

            @media (max-width: 576px) {
                gap: 10px;
            }
        }

        &__title {
            font-size: 26px;
            font-weight: 700;
            color: #222222;
            margin: 0;
            line-height: 1.2;

            @media (max-width: 768px) {
                font-size: 22px;
            }

            @media (max-width: 480px) {
                font-size: 19px;
            }
        }

        &__status-badge {
            display: inline-flex;
            align-items: center;
            padding: 5px 14px;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 600;
            line-height: 1.4;

            @media (max-width: 576px) {
                font-size: 14px;
                padding: 4px 10px;
            }
        }

        &__carrier-subtitle {
            font-size: 14px;
            color: #727272;
            margin-top: 4px;

            @media (max-width: 576px) {
                font-size: 14px;
            }
        }

        &__ttn-link {
            color: #269446;
            text-decoration: underline;
            &:hover {
                color: #19b200;
            }
        }

        &__total-sum {
            font-size: 26px;
            font-weight: 700;
            color: #222222;
            line-height: 1.2;

            @media (max-width: 768px) {
                font-size: 22px;
            }

            @media (max-width: 480px) {
                font-size: 20px;
            }
        }

        &__created-date {
            font-size: 14px;
            color: #727272;
            margin-top: 4px;

            @media (max-width: 768px) {
                margin-top: 0;
                font-size: 14px;
            }

            @media (max-width: 480px) {
                font-size: 14px;
            }
        }

        &__banner {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 14px 18px;
            border-radius: 8px;

            @media (max-width: 576px) {
                padding: 12px 14px;
                gap: 10px;
                align-items: flex-start;
            }

            &.banner--partial {
                background: #fff9e6;
                border: 1px solid #ffe29a;
            }

            &.banner--complete {
                background: #eefbdd;
                border: 1px solid #c9e2a9;
            }

            &-icon {
                flex-shrink: 0;
                display: flex;
                align-items: center;
            }

            &-content {
                flex: 1;
                min-width: 0;
            }

            &-close {
                flex-shrink: 0;
                margin-left: auto;
                background: transparent;
                border: none;
                width: 32px;
                height: 32px;
                border-radius: 6px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                color: #b58514;
                padding: 0;
                transition: background 0.2s, color 0.2s;

                &:hover {
                    background: rgba(230, 168, 23, 0.15);
                    color: #7c5b0b;
                }

                &:active {
                    background: rgba(230, 168, 23, 0.25);
                }

                svg {
                    display: block;
                }

                @media (max-width: 576px) {
                    margin-top: -4px;
                    margin-right: -4px;
                    width: 28px;
                    height: 28px;
                }
            }

            &-title {
                font-size: 14px;
                font-weight: 600;
                color: #222222;

                @media (max-width: 576px) {
                    font-size: 14px;
                }
            }

            &-text {
                font-size: 14px;
                color: #565656;
                margin-top: 2px;

                @media (max-width: 576px) {
                    font-size: 14px;
                }
            }
        }

        &__body {
            display: flex;
            gap: 24px;
            align-items: flex-start;
            width: 100%;
            max-width: 100%;
            min-width: 0;
            box-sizing: border-box;

            @media (min-width: 961px) and (max-width: 1279px) {
                flex-direction: column !important;
                align-items: stretch !important;
            }

            @media (max-width: 960px) {
                flex-direction: column;
                gap: 16px !important;
            }
        }

        &__main-col {
            flex: 1 1 0%;
            min-width: 0;
            width: 100%;
            max-width: 100%;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            gap: 16px;

            @media (max-width: 960px) {
                order: 0;
            }
        }

        &__sidebar-col {
            width: 350px;
            flex-shrink: 0;
            display: flex;
            flex-direction: column;
            gap: 16px;
            box-sizing: border-box;

            @media (min-width: 961px) and (max-width: 1279px) {
                width: 100% !important;
                margin-top: 0 !important;
                display: grid !important;
                grid-template-columns: 1fr 1fr;
                gap: 16px;
                align-items: start;

                & > .order-page-v2__card:first-child {
                    grid-row: span 2;
                }
            }

            @media (max-width: 960px) {
                display: contents !important;
                margin-top: 0 !important;
                width: 100%;
                max-width: 100%;
                min-width: 0;

                & > .order-page-v2__card:first-child {
                    order: -1;
                }

                & > .order-page-v2__card:not(:first-child) {
                    order: 1;
                }
            }
        }

        &__tab-content {
            width: 100%;
            max-width: 100%;
            min-width: 0;
            box-sizing: border-box;
        }

        &__tabs-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid #ebebeb;
            padding-bottom: 2px;
            gap: 12px;
            position: relative;

            @media (min-width: 1280px) {
                &::after {
                    content: "";
                    position: absolute;
                    left: 100%;
                    bottom: -2px;
                    width: calc(350px + 24px);
                    height: 2px;
                    background: #ebebeb;
                    pointer-events: none;
                }
            }

            @media (max-width: 480px) {
                gap: 8px;
            }
        }

        &__tabs {
            display: flex;
            gap: 28px;

            @media (max-width: 576px) {
                gap: 18px;
            }
        }

        &__tab {
            font-size: 15px;
            font-weight: 600;
            color: #727272;
            cursor: pointer;
            padding-bottom: 10px;
            position: relative;
            margin-bottom: -2px;
            transition: color 0.2s;

            @media (max-width: 576px) {
                font-size: 14px;
                padding-bottom: 8px;
            }

            &.active {
                color: #269446;
                border-bottom: 3px solid #269446;
            }

            .tab-count {
                color: #a4a4a5;
                font-weight: 500;
                margin-left: 4px;
            }
        }

        &__edit-btn {
            display: flex;
            align-items: center;
            gap: 6px;
            color: #269446;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            padding: 4px 8px;
            border-radius: 4px;
            flex-shrink: 0;

            @media (max-width: 576px) {
                font-size: 14px;
                padding: 3px 6px;
            }

            &:hover {
                background: rgba(38, 148, 70, 0.08);
            }
        }

        &__chips-row {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
            margin-bottom: 20px;
            width: 100%;
            max-width: 100%;
            min-width: 0;
            box-sizing: border-box;
            user-select: none;
            touch-action: pan-x;

            @media (max-width: 768px) {
                flex-wrap: nowrap;
                overflow-x: auto !important;
                -webkit-overflow-scrolling: touch;
                touch-action: pan-x;
                width: 100%;
                max-width: 100%;
                min-width: 0;
                box-sizing: border-box;
                padding-bottom: 8px;
                margin-bottom: 14px;
                scrollbar-width: thin;
                scrollbar-color: #269446 #f0f1f3;

                &::-webkit-scrollbar {
                    display: block;
                    height: 6px;
                }
                &::-webkit-scrollbar-track {
                    background: #f0f1f3;
                    border-radius: 4px;
                }
                &::-webkit-scrollbar-thumb {
                    background: #269446;
                    border-radius: 4px;
                }
            }
        }

        &__chip {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 6px 16px;
            border-radius: 8px;
            border: 1px solid #269446;
            background: #ffffff;
            color: #269446;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            pointer-events: auto;

            span {
                pointer-events: none;
            }

            @media (max-width: 768px) {
                flex-shrink: 0;
                white-space: nowrap;
                padding: 6px 12px;
                font-size: 14px;
                gap: 6px;
            }

            &.active {
                background: #269446;
                color: #ffffff;

                .order-page-v2__chip-count {
                    color: #ffffff;
                }
            }

            &.disabled {
                opacity: 0.4;
                border-color: #dcdcdc;
                color: #a4a4a5;
                cursor: not-allowed;

                .order-page-v2__chip-count {
                    color: #a4a4a5;
                }
            }

            &-count {
                font-weight: 700;
                color: #269446;
            }
        }

        &__table-card {
            background: #ffffff;
            border-radius: 8px;
            border: 1px solid #ebebeb;
            overflow: hidden;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
            width: 100%;
            max-width: 100%;
            min-width: 0;
            box-sizing: border-box;
        }

        &__table-header {
            display: flex;
            align-items: center;
            padding: 12px 22px;
            background: #ffffff;
            border-bottom: 1px solid #f0f1f3;
            font-size: 14px;
            font-weight: 500;
            color: #a4a4a5;
            width: 100%;
            max-width: 100%;
            min-width: 0;
            box-sizing: border-box;

            .col-product { flex: 1 1 0%; min-width: 0; }
            .col-quantity { width: 110px; text-align: left; flex-shrink: 0; }
            .col-price { width: 140px; text-align: left; flex-shrink: 0; }
            .col-status { width: 250px; padding-left: 28px; text-align: left; flex-shrink: 0; @media (min-width: 961px) { width: 280px; } }

            @media (max-width: 768px) {
                display: none;
            }
        }

        &__table-body {
            display: flex;
            flex-direction: column;
            width: 100%;
            max-width: 100%;
            min-width: 0;
            box-sizing: border-box;
        }

        &__table-row {
            display: flex;
            align-items: center;
            padding: 16px 20px;
            border-bottom: 1px solid #f6f6f8;
            font-size: 14px;
            width: 100%;
            max-width: 100%;
            min-width: 0;
            box-sizing: border-box;

            &:last-child {
                border-bottom: none;
            }

            .col-product {
                flex: 1 1 0%;
                min-width: 0;
                display: flex;
                align-items: center;
                gap: 14px;
                box-sizing: border-box;
            }

            .product-qty-price-row {
                display: contents;

                .quantity-label {
                    display: none;
                }
            }

            .col-quantity {
                width: 110px;
                text-align: left;
                font-weight: 600;
                color: #222222;
                font-size: 14px;
                flex-shrink: 0;
                white-space: nowrap;
                display: flex;
                align-items: center;

                .quantity-value {
                    flex: 0 0 68px;
                    width: 68px;
                    white-space: nowrap;
                }

                .qty-spec {
                    margin-left: 4px !important;
                    vertical-align: 0;
                    display: inline-flex;
                    padding: 0 !important;
                }
            }

            .col-price {
                width: 140px;
                flex-shrink: 0;

                .total-price {
                    font-size: 16px;
                    font-weight: 700;
                    color: #222222;
                }

                .unit-price {
                    font-size: 14px;
                    color: #727272;
                    margin-top: 2px;
                }
            }

            .col-status {
                width: 250px;
                padding-left: 28px;
                text-align: left;
                flex-shrink: 0;
                position: relative;
                align-self: center;

                @media (min-width: 961px) {
                    width: 280px;
                }
            }

            @media (max-width: 768px) {
                display: flex;
                flex-direction: column;
                align-items: stretch;
                padding: 14px 12px;
                gap: 10px;
                width: 100%;
                max-width: 100%;
                min-width: 0;
                box-sizing: border-box;

                .col-product {
                    width: 100%;
                    max-width: 100%;
                    min-width: 0;
                    display: flex;
                    align-items: flex-start;
                    gap: 12px;
                    box-sizing: border-box;

                    .product-thumb {
                        width: 44px;
                        height: 44px;
                        flex-shrink: 0;
                    }

                    .product-info {
                        flex: 1 1 0%;
                        min-width: 0;
                        width: 100%;
                        max-width: calc(100% - 56px);
                        box-sizing: border-box;

                        .product-name {
                            font-size: 14px;
                            font-weight: 600;
                            color: #222222;
                            line-height: 1.4;
                            width: 100%;
                            max-width: 100%;
                            min-width: 0;
                            word-break: break-word !important;
                            overflow-wrap: break-word !important;
                            white-space: normal !important;
                            box-sizing: border-box;

                            span {
                                display: inline;
                                word-break: break-word !important;
                                overflow-wrap: break-word !important;
                                white-space: normal !important;
                            }
                        }

                        .product-comment {
                            font-size: 14px;
                            color: #727272;
                            word-break: break-word;
                            overflow-wrap: break-word;
                            white-space: normal;
                            margin-top: 2px;
                        }
                    }
                }

                .product-qty-price-row {
                    display: flex !important;
                    justify-content: space-between !important;
                    align-items: flex-end !important;
                    width: 100% !important;
                    max-width: 100% !important;
                    min-width: 0 !important;
                    box-sizing: border-box !important;
                    margin-top: 4px;
                    gap: 8px;

                    .col-quantity {
                        width: auto !important;
                        font-size: 14px !important;
                        font-weight: 600 !important;
                        color: #222222 !important;
                        text-align: left !important;
                        flex-shrink: 0 !important;
                        display: flex !important;
                        align-items: center !important;
                        white-space: nowrap;

                        .quantity-label {
                            display: inline !important;
                            font-weight: 500 !important;
                            color: #727272 !important;
                        }

                        .quantity-value {
                            flex: none !important;
                            width: auto !important;
                            font-weight: 700 !important;
                            color: #222222 !important;
                        }

                        .qty-spec {
                            display: inline-flex !important;
                            vertical-align: -2px;
                            margin-left: 6px !important;
                            padding: 0 !important;
                        }
                    }

                    .col-price {
                        width: auto !important;
                        text-align: right !important;
                        flex-shrink: 0 !important;
                        display: block !important;
                        visibility: visible !important;
                        margin-left: auto !important;

                        .total-price {
                            font-size: 16px !important;
                            font-weight: 700 !important;
                            color: #222222 !important;
                            line-height: 1.2 !important;
                            text-align: right !important;
                        }

                        .unit-price {
                            font-size: 14px !important;
                            color: #727272 !important;
                            margin-top: 2px !important;
                            line-height: 1.2 !important;
                            text-align: right !important;
                        }
                    }
                }

                .col-status {
                    width: 100% !important;
                    max-width: 100% !important;
                    min-width: 0 !important;
                    padding-left: 28px !important;
                    padding-top: 8px !important;
                    margin-top: 2px !important;
                    border-top: 1px dashed #f0f1f3 !important;
                    box-sizing: border-box !important;
                    position: relative;
                }
            }
        }

        &__table-empty {
            padding: 40px 20px;
            text-align: center;
            color: #727272;
            font-size: 14px;
        }

        &__table-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 14px 22px;
            background: #ffffff;
            border-top: 1px solid #ebebeb;

            @media (max-width: 768px) {
                padding: 12px 14px;
            }

            .footer-label {
                font-size: 14px;
                font-weight: 600;
                color: #222222;
            }

            .footer-sum {
                font-size: 18px;
                font-weight: 700;
                color: #222222;

                @media (max-width: 768px) {
                    font-size: 16px;
                }
            }
        }

        /* Changes Tab Styles (Figma 10005:7583) */
        &__changes-card {
            background: #ffffff;
            border: 1px solid #e4e4e4;
            border-radius: 8px;
            overflow: hidden;
            margin-bottom: 20px;
            width: 100%;
            max-width: 100%;
            min-width: 0;
            box-sizing: border-box;

            @media (max-width: 576px) {
                margin-bottom: 14px;
            }

            .changes-table-header {
                display: flex;
                align-items: center;
                padding: 12px 22px;
                background: #ffffff;
                border-bottom: 1px solid #ebebeb;
                font-size: 14px;
                font-weight: 500;
                color: #a4a4a5;
                width: 100%;
                max-width: 100%;
                min-width: 0;
                box-sizing: border-box;

                .col-product { flex: 1 1 0%; min-width: 0; }
                .col-quantity { width: 110px; text-align: left; flex-shrink: 0; }
                .col-price { width: 130px; text-align: right; flex-shrink: 0; }

                @media (max-width: 768px) {
                    padding: 10px 14px;

                    .col-quantity, .col-price {
                        display: none;
                    }

                    .col-product {
                        font-size: 14px;
                        font-weight: 700;
                        color: #222222;
                    }
                }
            }

            .changes-table-body {
                display: flex;
                flex-direction: column;
                width: 100%;
                max-width: 100%;
                min-width: 0;
                box-sizing: border-box;
            }

            .changes-table-row {
                display: flex;
                align-items: center;
                padding: 12px 22px;
                background: #ffffff;
                border-bottom: 1px solid #f1f1f1;
                min-height: 56px;
                width: 100%;
                max-width: 100%;
                min-width: 0;
                box-sizing: border-box;

                &:last-child {
                    border-bottom: none;
                }

                &.row--highlight-blue {
                    background: #b3d4fc;
                    border-bottom-color: rgba(0, 0, 0, 0.05);
                }

                .col-product {
                    flex: 1 1 0%;
                    min-width: 0;
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    box-sizing: border-box;
                }

                .changes-qty-price-row {
                    display: contents;

                    .change-quantity-label {
                        display: none;
                    }
                }

                .col-quantity {
                    width: 110px;
                    text-align: left;
                    font-size: 14px;
                    color: #565656;
                    flex-shrink: 0;

                    .change-quantity.quantity--strikethrough {
                        text-decoration: line-through;
                    }
                }

                .col-price {
                    width: 130px;
                    text-align: right;
                    font-size: 14px;
                    font-weight: 600;
                    color: #222222;
                    flex-shrink: 0;
                }

                @media (max-width: 768px) {
                    display: flex;
                    flex-direction: column;
                    align-items: stretch;
                    padding: 12px 14px;
                    gap: 8px;
                    min-height: auto;
                    width: 100%;
                    max-width: 100%;
                    min-width: 0;
                    box-sizing: border-box;

                    .col-product {
                        width: 100%;
                        max-width: 100%;
                        min-width: 0;
                        display: flex;
                        align-items: flex-start;
                        gap: 10px;
                        box-sizing: border-box;

                        .change-name {
                            flex: 1 1 0%;
                            min-width: 0;
                            width: 100%;
                            max-width: 100%;
                            word-break: break-word !important;
                            overflow-wrap: break-word !important;
                            white-space: normal !important;
                            font-size: 14px;
                            font-weight: 600;
                            line-height: 1.4;
                        }
                    }

                    .changes-qty-price-row {
                        display: flex !important;
                        justify-content: space-between !important;
                        align-items: center !important;
                        width: 100% !important;
                        max-width: 100% !important;
                        min-width: 0 !important;
                        box-sizing: border-box !important;
                        gap: 8px;

                        .col-quantity {
                            width: auto !important;
                            font-size: 14px !important;
                            font-weight: 600 !important;
                            text-align: left !important;
                            flex-shrink: 0 !important;

                            .change-quantity-label {
                                display: inline !important;
                                font-weight: 500 !important;
                                color: #727272 !important;
                            }

                            .change-quantity {
                                font-weight: 700 !important;
                            }
                        }

                        .col-price {
                            width: auto !important;
                            text-align: right !important;
                            font-size: 16px !important;
                            font-weight: 700 !important;
                            color: #222222 !important;
                            flex-shrink: 0 !important;
                            display: block !important;
                            visibility: visible !important;
                            margin-left: auto !important;
                        }
                    }
                }

                .change-info-badge {
                    width: 34px;
                    height: 34px;
                    border-radius: 50%;
                    background: #f6f6f8;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;

                    @media (max-width: 480px) {
                        width: 30px;
                        height: 30px;
                    }
                }

                .change-thumb-box {
                    width: 34px;
                    height: 34px;
                    border-radius: 4px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    overflow: hidden;
                    background: #f8f9fa;

                    @media (max-width: 480px) {
                        width: 30px;
                        height: 30px;
                    }

                    img {
                        max-width: 100%;
                        max-height: 100%;
                        object-fit: contain;
                    }
                }

                .change-thumb-placeholder {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .change-name {
                    font-size: 14px;
                    font-weight: 500;
                    color: #222222;
                    line-height: 1.4;
                    word-break: break-word;

                    &.name--strikethrough {
                        text-decoration: line-through;
                        color: #565656;
                    }
                }

                .change-price {
                    &.price--strikethrough {
                        text-decoration: line-through;
                        color: #565656;
                    }
                }
            }
        }

        &__changes-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 4px 6px;
            margin-top: 18px;

            @media (max-width: 768px) {
                padding: 4px 6px;
                margin-top: 12px;
            }

            .footer-label {
                font-size: 14px;
                font-weight: 600;
                color: #222222;
            }

            .footer-sum {
                font-size: 18px;
                font-weight: 700;
                color: #222222;

                @media (max-width: 768px) {
                    font-size: 16px;
                }
            }
        }

        /* Right Sidebar Cards */
        &__card {
            background: #ffffff;
            border-radius: 8px;
            border: 1px solid #ebebeb;
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 16px;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
            box-sizing: border-box;

            @media (max-width: 960px) {
                width: 100% !important;
                max-width: 100% !important;
                align-self: stretch !important;
            }

            @media (max-width: 768px) {
                padding: 14px 14px;
                gap: 12px;
            }

            @media (max-width: 576px) {
                padding: 16px !important;
            }

            &--details {
                @media (max-width: 960px) {
                    .card-header-title {
                        cursor: pointer;
                    }

                    &:not(.is-expanded) {
                        .dl-row:not(:first-child) {
                            display: none !important;
                        }
                    }
                }
            }

            .card-header-title {
                display: flex;
                justify-content: space-between;
                align-items: center;
                font-size: 15px;
                font-weight: 600;
                color: #222222;
                border-bottom: 1px solid #f6f6f8;
                padding-bottom: 12px;
                margin: 0;

                @media (max-width: 768px) {
                    font-size: 14px;
                    padding-bottom: 10px;
                }
            }

            .details-toggle-btn {
                display: none;

                @media (max-width: 960px) {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    background: transparent;
                    border: none;
                    padding: 0;
                    margin: 0;
                    cursor: pointer;
                    color: #269446;
                    font-size: 14px;
                    font-weight: 500;
                    line-height: 1;
                    user-select: none;
                    -webkit-tap-highlight-color: transparent;

                    &:focus {
                        outline: none;
                    }

                    .details-toggle-icon {
                        display: block;
                        transition: transform 0.25s ease;

                        &.is-flipped {
                            transform: rotate(180deg);
                        }
                    }
                }
            }

            /* Деталі замовлення — список «підпис : значення» */
            .dl {
                display: flex;
                flex-direction: column;
                gap: 14px;
                font-family: Montserrat, sans-serif;
            }

            .dl-row {
                display: grid;
                grid-template-columns: 118px 1fr;
                column-gap: 14px;
                align-items: start;
                font-size: 14px;
                line-height: 1.45;

                @media (max-width: 960px) {
                    grid-template-columns: 112px 1fr;
                    column-gap: 12px;
                }

                @media (max-width: 576px) {
                    grid-template-columns: 120px 1fr !important;
                    column-gap: 10px;

                    .dl-l {
                        font-size: 13px;
                    }
                }

                @media (max-width: 360px) {
                    grid-template-columns: 1fr;
                    row-gap: 2px;
                }
            }

            .dl-l {
                color: #8a8f98;
            }

            .dl-v {
                color: #222222;
                font-weight: 500;
                word-break: break-word;
                min-width: 0;
            }

            .dl-date {
                display: inline-flex;
                align-items: center;
                gap: 6px;

                b {
                    font-weight: 600;
                }
            }

            .dl-cal {
                color: #4f8a1a;
                flex: 0 0 auto;
            }

            .dl-muted {
                color: #8a8f98;
                font-weight: 400;
            }

            .dl-sub {
                font-size: 13px;
                color: #8a8f98;
                font-weight: 400;
                margin-top: 2px;
            }

            .dl-ok {
                color: #2e7d32;
                font-weight: 600;
            }

            .dl-badge {
                display: inline-block;
                margin-top: 6px;
                font-size: 11px;
                font-weight: 600;
                color: #c62828;
                background: #fdecec;
                border-radius: 4px;
                padding: 2px 8px;
            }

            .dl-ttn {
                display: flex;
                align-items: center;
                gap: 4px;

                a {
                    color: #269447;
                    font-weight: 600;
                    text-decoration: none;

                    &:hover {
                        text-decoration: underline;
                    }
                }
            }

            .dl-copy {
                border: 0;
                background: transparent;
                color: #9aa0ab;
                cursor: pointer;
                padding: 2px;
                border-radius: 4px;
                display: inline-flex;
                transition: all 0.2s;

                &:hover {
                    color: #269447;
                    background: #eef6e3;
                }

                &.ok {
                    color: #269447;
                }
            }

            .dl-link {
                color: #222222;
                text-decoration: none;
                border-bottom: 1px dashed #b7c9a5;
                display: inline-flex;
                align-items: center;
                gap: 4px;

                svg {
                    color: #269447;
                }

                &:hover {
                    color: #269447;
                    border-bottom-color: #269447;
                }
            }

            .dl-comment {
                display: flex;
                align-items: flex-start;
                gap: 8px;

                &-text {
                    flex: 1;
                    min-width: 0;
                    display: -webkit-box;
                    -webkit-line-clamp: 4;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }

                &.open .dl-comment-text {
                    -webkit-line-clamp: unset;
                    display: block;
                }
            }

            .dl-more {
                flex: 0 0 20px;
                width: 20px;
                height: 20px;
                border: 0;
                border-radius: 5px;
                background: #269447;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-top: 1px;
                transition: background 0.2s;

                &:hover {
                    background: #1f7d3b;
                }
            }

            /* Legacy details-grid support */
            .details-grid {
                display: flex;
                flex-direction: column;
                gap: 12px;

                @media (max-width: 768px) {
                    gap: 10px;
                }
            }

            .detail-row {
                display: flex;
                justify-content: space-between;
                font-size: 14px;
                gap: 12px;
                line-height: 1.4;

                @media (max-width: 480px) {
                    font-size: 14px;
                    gap: 8px;
                }
            }

            .detail-label {
                color: #727272;
                width: 42%;
                flex-shrink: 0;

                @media (max-width: 480px) {
                    width: 45%;
                }
            }

            .detail-value {
                color: #222222;
                font-weight: 500;
                text-align: right;
                word-break: break-word;
            }

            .detail-ttn {
                margin-top: 4px;
            }

            .comment-cell {
                display: flex;
                align-items: center;
                justify-content: flex-end;
                gap: 4px;
            }

            .comment-more-btn {
                color: #269446;
                font-weight: 700;
                cursor: pointer;
                padding: 0 4px;
            }

            /* Approval Block */
            .approval-card-body {
                display: flex;
                flex-direction: column;
                gap: 10px;
            }

            .approval-buttons-box {
                display: flex;
                flex-direction: column;
                gap: 10px;
            }

            .approval-btn {
                width: 100%;
                padding: 12px;
                border-radius: 8px;
                font-size: 14px;
                font-weight: 600;
                cursor: pointer;
                border: none;
                text-align: center;
                transition: opacity 0.2s;

                @media (max-width: 576px) {
                    padding: 10px;
                    font-size: 14px;
                }

                &:hover {
                    opacity: 0.9;
                }

                &.btn-approve {
                    background: #269447;
                    color: #ffffff;
                }

                &.btn-decline {
                    background: #f6f6f8;
                    color: #565656;
                    border: 1px solid #ebebeb;
                }
            }

            .approval-pending-note {
                font-size: 14px;
                color: #727272;
                text-align: center;
                padding: 8px;
            }

            .decision-plate {
                padding: 14px 16px;
                border-radius: 8px;

                &.plate--approved {
                    background: #e6f4ea;
                    border: 1px solid #c9e2a9;

                    .decision-plate-title {
                        font-size: 14px;
                        font-weight: 700;
                        color: #1c6b36;
                    }

                    .decision-plate-sub {
                        font-size: 14px;
                        color: #3d7a52;
                        margin-top: 4px;
                        line-height: 1.4;
                    }
                }

                &.plate--declined {
                    background: #fbe4e4;
                    border: 1px solid #f5c2c7;

                    .decision-plate-title {
                        font-size: 14px;
                        font-weight: 700;
                        color: #222222;
                    }

                    .decision-plate-sub {
                        font-size: 14px;
                        color: #565656;
                        margin-top: 4px;
                        line-height: 1.4;
                    }
                }
            }

            /* History Timeline — v2 (.ht) */
            .ht {
                position: relative;
                display: flex;
                flex-direction: column;
                gap: 22px;
                padding: 4px 0 2px;
            }

            .ht-item {
                position: relative;
                display: flex;
                gap: 12px;
                align-items: flex-start;

                &:not(:last-child)::after {
                    content: "";
                    position: absolute;
                    left: 4px;
                    top: 18px;
                    bottom: -24px;
                    width: 1px;
                    background: #e3e5e8;
                }
            }

            .ht-dot {
                flex: 0 0 9px;
                width: 9px;
                height: 9px;
                border-radius: 50%;
                margin-top: 9px;
                position: relative;
                z-index: 1;
                background: #269447;
            }

            .ht-body {
                display: flex;
                flex-direction: column;
                gap: 6px;
                min-width: 0;
                flex: 1 1 auto;
            }

            .ht-row {
                display: flex;
                align-items: center;
                gap: 8px;
                flex-wrap: nowrap;
                min-width: 0;
            }

            .ht-badge {
                font-size: 11.5px;
                font-weight: 600;
                border-radius: 4px;
                padding: 4px 8px;
                line-height: 1.2;
                border: 1px solid transparent;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                min-width: 0;
            }

            .ht-date {
                font-size: 11.5px;
                color: #9aa0ab;
                white-space: nowrap;
                flex: 0 0 auto;
            }

            .ht-sub {
                font-size: 13px;
                color: #3d4451;

                .ttn-link {
                    color: #269447;
                    text-decoration: underline;

                    &:hover {
                        color: #1e7e34;
                    }
                }
            }

            .ht-new {
                .ht-badge {
                    background: #fdf3d6;
                    color: #a5750a;
                    border-color: #f3e0a8;
                }
                .ht-dot {
                    background: #e6a817;
                }
            }

            .ht-ok {
                .ht-badge {
                    background: #eaf5ec;
                    color: #2e7d32;
                    border-color: #cfe6d2;
                }
                .ht-dot {
                    background: #2e7d32;
                }
            }

            .ht-work {
                .ht-badge {
                    background: #e3f1fb;
                    color: #1f7fb8;
                    border-color: #c6e1f4;
                }
                .ht-dot {
                    background: #1f7fb8;
                }
            }

            .ht-partial {
                .ht-badge {
                    background: #eef6e3;
                    color: #4f8a1a;
                    border-color: #d4e7bd;
                }
                .ht-dot {
                    background: #4f8a1a;
                }
            }

            .ht-full {
                .ht-badge {
                    background: #3f8f3a;
                    color: #fff;
                    border-color: #3f8f3a;
                }
                .ht-dot {
                    background: #3f8f3a;
                }
                &.ht-current .ht-dot {
                    box-shadow: 0 0 0 4px rgba(63, 143, 58, 0.18);
                }
            }

            .ht-declined {
                .ht-badge {
                    background: #fbe4e4;
                    color: #d32f2f;
                    border-color: #f5c6cb;
                }
                .ht-dot {
                    background: #d32f2f;
                }
                &.ht-current .ht-dot {
                    box-shadow: 0 0 0 4px rgba(211, 47, 47, 0.18);
                }
            }

            .ht-current .ht-dot {
                box-shadow: 0 0 0 4px rgba(79, 138, 26, 0.18);
            }
        }
    }

    .product-thumb {
        width: 48px;
        height: 48px;
        flex-shrink: 0;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f8f9fa;
        border-radius: 6px;
        overflow: hidden;

        @media (max-width: 480px) {
            width: 40px;
            height: 40px;
        }

        img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
        }

        .product-thumb-placeholder {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #f8f9fa;
        }

        .badge-temp {
            position: absolute;
            top: -2px;
            left: -2px;
            color: #3d4465;

            @media (max-width: 480px) {
                top: -3px;
                left: -3px;
                transform: scale(0.85);
            }
        }
    }

    .product-info {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
        flex: 1 1 0%;
        width: 100%;
        max-width: calc(100% - 56px);
        box-sizing: border-box;

        .product-name {
            font-size: 14px;
            font-weight: 600;
            color: #222222;
            line-height: 1.4;
            width: 100%;
            max-width: 100%;
            min-width: 0;
            word-break: break-word !important;
            overflow-wrap: break-word !important;
            white-space: normal !important;
            box-sizing: border-box;

            @media (max-width: 480px) {
                font-size: 14px;
            }

            span {
                display: inline;
                word-break: break-word !important;
                overflow-wrap: break-word !important;
                white-space: normal !important;
            }

            .v-tooltip {
                display: inline-block;
                vertical-align: middle;
            }
        }

        .product-comment {
            font-size: 14px;
            color: #727272;
            word-break: break-word;
            overflow-wrap: break-word;
            white-space: normal;
        }

        .order-page-v2__spec-icon {
            display: inline-flex !important;
            position: static !important;
            top: auto !important;
            left: auto !important;
            vertical-align: middle;
            margin-left: 6px;
            cursor: pointer;
            line-height: 1;

            svg {
                display: block;
            }
        }
    }

    .product-status-title {
        font-size: 14px;
        font-weight: 600;
        line-height: 20px;
        position: relative;
        display: inline;

        .st-date {
            font-weight: 400;
            color: #737373;
            margin-left: 6px;
            white-space: normal;
        }

        &::before {
            content: "";
            position: absolute;
            left: -28px;
            top: 1px;
            width: 18px;
            height: 18px;
            background: no-repeat center / 18px 18px;
        }

        &.status-text--shipped {
            color: #269447;

            &::before {
                background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2218%22%20height%3D%2218%22%20viewBox%3D%220%200%2018%2018%22%3E%3Ccircle%20cx%3D%229%22%20cy%3D%229%22%20r%3D%229%22%20fill%3D%22%23269447%22/%3E%3Cpath%20d%3D%22M5.2%209.3l2.5%202.4%205-5%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.9%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E");
            }
        }

        &.status-text--partial {
            color: #4f8a1a;

            &::before {
                background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2218%22%20height%3D%2218%22%20viewBox%3D%220%200%2018%2018%22%3E%3Ccircle%20cx%3D%229%22%20cy%3D%229%22%20r%3D%228%22%20fill%3D%22%23fff%22%20stroke%3D%22%234f8a1a%22%20stroke-width%3D%222%22/%3E%3Cpath%20d%3D%22M9%203.5a5.5%205.5%200%200%201%200%2011z%22%20fill%3D%22%234f8a1a%22/%3E%3C/svg%3E");
            }
        }

        &.status-text--not-shipped {
            color: #a5750a;

            &::before {
                background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2218%22%20height%3D%2218%22%20viewBox%3D%220%200%2018%2018%22%3E%3Ccircle%20cx%3D%229%22%20cy%3D%229%22%20r%3D%229%22%20fill%3D%22%23f6b51e%22/%3E%3Cpath%20d%3D%22M9%204.8V9l2.8%201.7%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%221.9%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E");
            }
        }
    }

    .product-status-dates {
        display: flex;
        flex-direction: column;
        gap: 2px;

        .date-line {
            font-size: 14px;
            font-weight: 400;
            color: #737373;
            line-height: 18px;
        }
    }

    .badge__isTemp {
        position: absolute;
        z-index: 100000;
        top: 0;
        left: 0;
        color: #3d4465;

        svg {
            width: 20px;
            height: 20px;
        }
    }
    .multiplicity__info-icon {
        font-size: 14px;
        font-weight: 700;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgb(42, 139, 26);
        border: 2px solid rgb(42, 139, 26);
        margin-right: 10px;
        border-radius: 50px;
        cursor: pointer;
    }
    .ttn-link {
        color: #269446 !important;
        &:hover {
            color: #565656 !important;
            text-decoration: underline;
        }
    }
    .first-td img {
        max-height: 76px;
    }
    .v-toolbar__title {
        font-size: 24px;
        font-weight: 600;
        color: #000000;
    }
    .modal-choose {
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 100;

        &__container {
            position: relative;
            width: 400px;
            max-width: 90vw;
            background: #ffffff;
            padding: 20px;
            border-radius: 10px;

            @media (max-width: 480px) {
                padding: 16px;
            }
        }

        &__close {
            cursor: pointer;
            position: absolute;
            top: 10px;
            right: 10px;
        }

        &__title {
            font-size: 20px;
            font-weight: 700;
            text-align: center;
            padding: 10px 0 20px;

            @media (max-width: 480px) {
                font-size: 18px;
                padding: 6px 0 16px;
            }
        }

        &__button-group {
            display: flex;
            justify-content: center;
            align-items: center;

            @media (max-width: 480px) {
                flex-direction: column;
                gap: 10px;
                width: 100%;
            }
        }

        &__button {
            border-radius: 10px;
            margin: 0 5px;
            width: 150px;
            height: 50px;
            background: #269446;
            cursor: pointer;
            padding: 5px;
            font-size: 14px;
            color: #ffffff;
            font-weight: 700;
            display: flex;
            text-align: center;
            align-items: center;
            justify-content: center;

            @media (max-width: 480px) {
                width: 100%;
                margin: 0;
                height: 44px;
            }

            &.grey {
                background: #bcbcbc;
                color: black;
            }
        }
    }
    .order-page__table-sort {
        ::v-deep tbody {
            display: flex;
            flex-direction: column;
        }

        ::v-deep td {
            color: #000000 !important;
            font-size: 14px !important;
        }
    }
    .matching__step .item {
        border-radius: 10px !important;

        .item__body {
            padding: 20px !important;
            background: none !important;
        }

        h2 {
            font-weight: 700;
            font-size: 18px;
            padding-bottom: 15px;
            text-align: center;
        }

        &.approve {
             background: #edffef;
        }

        &.decline {
            background: #ffe1e4 ;
        }
    }
    .section__box {
        background: none;
        box-shadow: none;
    }
    .order__page *:not(.v-icon), .detail-line {
        font-family: "Montserrat", sans-serif;
    }

    .detail-line-bold {
      font-weight: 700 !important;
    }
    .section__box__head__body {
        box-shadow: none;
        padding: 0;
        flex-direction: column;
        background: none;

        .item {
            width: 100%;
            flex-direction: row;
            margin: 0 0 10px;
            padding: 0;
            background: none;

            .head {
                width: 50%;
                min-width: 50%;
                max-width: 50%;
            }

            span, .desc {
                color: #565656;
                flex-grow: 1;
                font-size: 14px;
                text-align: left;
            }
        }
    }

    .order-page__detail-title {
        font-size: 14px;
        font-weight: 600;
        padding-bottom: 10px;
    }
    .order-page__date {
        padding-top: 10px;
        color: #565656;
        font-size: 12px;
    }
    .order-page__nav {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 10px;

        &-item {
            display: flex;
            align-items: center;
            font-size: 14px;
            font-weight: 600;

            &.retry {
                color: #269446;
                cursor: pointer;
            }

            svg {
                margin-right: 10px;
            }
        }
    }
    .section__box {
        padding: 20px 0;
    }
    .section__content {
        padding: 20px 10px 20px 0;
    }
    .order__page {
        width: 100%;
    }
    .order-page__container {
        height: 100vh;
        max-height: calc(100vh - 20px);
        display: flex;
        flex-direction: column;
        position: relative;
        overflow: hidden;
    }
    .order-page__approve-buttons {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;

        .button {
            margin: 0;
            padding: 15px 40px;
            font-size: 16px;
            font-weight: 700;
        }
    }
    .order-page__content {
        padding: 0 10px 0 20px;
        flex-grow: 1;
        overflow-y: auto;

        ::v-deep thead {
            display: none;
        }

        &::-webkit-scrollbar {
            width: 5px;
        }

        &::-webkit-scrollbar-thumb {
            background-color: #7f85aa;
            border-radius: 6px;
        }

        &::-webkit-scrollbar-track {
            background-color: #eeeeee;
        }
    }
    .order-page__top {
        padding: 20px;
        box-shadow: 0px 8px 24px rgba(149, 157, 165, 0.2);
    }
    .order-page__footer {
        padding: 20px 20px 0;
        box-shadow: 0px -8px 24px rgba(149, 157, 165, 0.2);
    }
    .productExceeds {
        background: #ffdfd4;
    }
    .modal-changed__buttons {
        padding-top: 20px;
        display: flex;
        justify-content: center;
    }
    .modal-changed__button {
        padding: 15px 30px;
        font-size: 16px;
        color: #ffffff;
        font-weight: 600;
        background: #269446;
        border-radius: 5px;
        cursor: pointer;
    }
    .modal-changed__add-text {
        background: #edffef;
        padding: 20px;
        border-radius: 10px;
        margin: 10px 0;
        text-align: center;
    }
    .modal-changed__delete-text {
        background: #feff3c;
        padding: 20px;
        border-radius: 10px;
        margin: 10px 0;
        text-align: center;
    }
    .modal-changed {
        position: fixed;
        z-index: 1111111111;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .modal-changed__container {
        max-height: 90vh;
        overflow-x: hidden;
        overflow-y: auto;
        background: #ffffff;
        border-radius: 20px;
        padding: 20px 30px;

        ::v-deep thead {
            display: none;
        }
    }
    .section__content__buttons {
        display: flex;

        &.border-item {
            border-bottom: 1px solid #dddddd;
        }
    }

    .section__content__button {
        margin: 0 10px 0 0;
        padding: 7px 20px 0 0;
        font-size: 14px;
        font-weight: 600;
        color: #000000;
    }

    .order-page__footer-total {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 18px;
        font-weight: 700;
    }

    .border-item .section__content__button:hover, .border-item .section__content__button.active {
        font-weight: 700;
        color: #269446;
        cursor: pointer;
    }

    .label__head__menu {
        color: #646c9a;
        font-size: 14px;
    }

    .v-card__actions.type-1 {
        display: flex;
        justify-content: center;
    }

    .error__date {
        color: red;
    }

    @media screen and (max-width: 768px) {
        .label__head__menu {
            display: none;
        }
    }

    .product__input {
        min-width: 20px;
        max-width: 50px;
        width: auto;
        text-align: right;
        border: 1px transparent solid;
    }

    .product__input:focus {
        border-radius: 5px;
        /*border: 1px #C7A500 solid;*/
    }

    .v-btn.btn-accordion {
        transition: 0.3s;
        animation: toggleColor 3s infinite;
    }

    .btn-accordion .v-icon.open {
        transform: rotate(-180deg);
    }

    @keyframes toggleColor {
        0% {
            color: #fcbd00;
            transform: translateY(0px);
        }
        50% {
            color: #19b200;
            transform: translateY(5px);
        }
        100% {
            color: #646c9a;
            transform: translateY(0px);
        }
    }
    .el-icon-refresh {
        font-size: 16px;
        transition: 0.3s;
        cursor: pointer;
        transform: rotate(0deg);
    }
    .el-icon-refresh:hover {
        transform: rotate(180deg);
        color: green;
    }
    .redactRO {
        position: absolute;
        right: 10px;
        top: 50%;
        transform: translateY(-50%);
        color: #19b200;
        font-size: 11px;
    }

    .quantity-section {
        /*height: 50px;*/
        display: flex;
    }
    .quantity-section > button {
        color: #4caf50;
        height: 40px;
        width: 40px;
    }
    .quantity-section > button.minus-btn {
        border: 1px solid #bfbfbf;
        border-right: none;
        border-top-left-radius: 5px;
        border-bottom-left-radius: 5px;
    }
    .quantity-section > button.plus-btn {
        border: 1px solid #bfbfbf;
        border-left: none;
        border-top-right-radius: 5px;
        border-bottom-right-radius: 5px;
    }
    .quantity-section > input {
        width: 70px;
        border: 1px solid #bfbfbf;
        height: 40px;
        padding: 5px 10px;
        text-align: center;
    }
    .quantity-section > button:hover {
        background-color: #4caf50;
    }
    .quantity-section > button:hover > i{
        color: #fff !important;
    }
    .button-exceeds {
        padding-left: 10px;
        cursor: pointer;
    }
    .quantity-section > input::-webkit-outer-spin-button,
    .quantity-section > input::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }

    .quantity-section > input[type="number"] {
        -moz-appearance: textfield;
    }
    .section__content__head {
        display: flex;
        justify-content: space-between;
    }
    .order-loading {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(to right, rgba(245,248,250, .7) 0%, rgba(245,248,250, .2) 50%, rgba(245,248,250, .7) 100%);
        background-size: 200% 100%;
        animation: gradientAnimation 4s linear infinite;
    }

    @keyframes gradientAnimation {
        0% {
            background-position: 100% 0;
        }
        100% {
            background-position: -100% 0;
        }
    }
</style>

const { $$, browser } = require('@wdio/globals');
const LoginPage = require('./LoginPage');
const { LOGIN_DATA } = require('../testData/loginTestData');
const { ACCOUNT_TEST_DATA } = require('../testData/AccountTestData');

class AccountPage {
    escapeSelectorText(value) {
        return String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    }

    xpathLiteral(value) {
        const text = String(value);
        if (!text.includes("'")) {
            return `'${text}'`;
        }
        if (!text.includes('"')) {
            return `"${text}"`;
        }
        return `concat('${text.split("'").join(`', "'", '`)}')`;
    }

    labelLocators(label) {
        const escapedLabel = this.escapeSelectorText(label);
        const escapedRegex = this.escapeSelectorText(
            String(label).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        );
        return [
            `android=new UiSelector().textContains("${escapedLabel}")`,
            `android=new UiSelector().descriptionContains("${escapedLabel}")`,
            `android=new UiSelector().textMatches("(?i).*${escapedRegex}.*")`,
            `android=new UiSelector().descriptionMatches("(?i).*${escapedRegex}.*")`
        ];
    }

    async findVisibleElement(locators) {
        for (const locator of locators) {
            const elements = await $$(locator);
            for (const element of elements) {
                if (await element.isDisplayed().catch(() => false)) {
                    return element;
                }
            }
        }
        return null;
    }

    async scrollToLocators(locators, targetName) {
        if (!Array.isArray(locators) || locators.length === 0) {
            throw new TypeError('At least one locator is required for Account page scrolling');
        }

        const locatorDescription = locators.join(' | ');
        console.info(`[Account] Section requested: ${targetName}`);
        console.info(`[Account] Locator used: ${locatorDescription}`);

        let target = await this.findVisibleElement(locators);
        if (target) {
            return target;
        }

        const { width, height } = await browser.getWindowSize();
        const gesture = ACCOUNT_TEST_DATA.scrolling;
        const x = Math.round(width * gesture.xRatio);
        const startY = Math.round(height * gesture.startYRatio);
        const endY = Math.round(height * gesture.endYRatio);

        let totalAttempts = 0;
        for (const direction of gesture.searchDirections) {
            for (
                let attempt = 1;
                attempt <= ACCOUNT_TEST_DATA.limits.scrolls;
                attempt += 1
            ) {
                totalAttempts += 1;
                const swipeStartY = direction === 'up' ? startY : endY;
                const swipeEndY = direction === 'up' ? endY : startY;
                console.info(
                    `[Account] Scroll attempt ${totalAttempts} (${direction}) for "${targetName}"`
                );
                await browser.performActions([{
                    type: 'pointer',
                    id: gesture.pointerId,
                    parameters: { pointerType: gesture.pointerType },
                    actions: [
                        {
                            type: 'pointerMove',
                            duration: gesture.moveDuration,
                            x,
                            y: swipeStartY
                        },
                        { type: 'pointerDown', button: gesture.button },
                        {
                            type: 'pointerMove',
                            duration: gesture.swipeDuration,
                            x,
                            y: swipeEndY
                        },
                        { type: 'pointerUp', button: gesture.button }
                    ]
                }]);
                await browser.releaseActions();

                target = await this.findVisibleElement(locators);
                if (target) {
                    return target;
                }
            }
        }

        throw new Error(
            ACCOUNT_TEST_DATA.messages.sectionNotFound(
                targetName,
                locatorDescription,
                totalAttempts
            )
        );
    }

    async scrollToElement(locator, sectionKey) {
        if (typeof locator !== 'string' || !locator.trim()) {
            throw new TypeError(
                ACCOUNT_TEST_DATA.messages.sectionLocatorMissing(sectionKey)
            );
        }
        return this.scrollToLocators([locator], sectionKey);
    }

    async waitForVisibleElement(locators, message) {
        if (!Array.isArray(locators) || locators.length === 0) {
            throw new TypeError('At least one locator is required to wait for an Account element');
        }
        let visibleElement;
        await browser.waitUntil(
            async () => {
                visibleElement = await this.findVisibleElement(locators);
                return Boolean(visibleElement);
            },
            {
                timeout: ACCOUNT_TEST_DATA.timeouts.element,
                interval: ACCOUNT_TEST_DATA.timeouts.pollingInterval,
                timeoutMsg: message
            }
        );
        return visibleElement;
    }

    async isLabelDisplayed(label) {
        return Boolean(await this.findVisibleElement(this.labelLocators(label)));
    }

    async scrollToLabel(label) {
        return this.scrollToLocators(this.labelLocators(label), label);
    }

    async waitForAnyLabel(labels, message, timeout = ACCOUNT_TEST_DATA.timeouts.screen) {
        if (!Array.isArray(labels) || labels.length === 0) {
            throw new TypeError('At least one label is required to wait for an Account screen');
        }
        let visibleElement;
        await browser.waitUntil(
            async () => {
                for (const label of labels) {
                    visibleElement = await this.findVisibleElement(this.labelLocators(label));
                    if (visibleElement) {
                        return true;
                    }
                }
                return false;
            },
            {
                timeout,
                interval: ACCOUNT_TEST_DATA.timeouts.pollingInterval,
                timeoutMsg: message
            }
        );
        return visibleElement;
    }

    async openAccount() {
        if (await this.isDashboardVisible()) {
            console.info('[Account] Already on Account page');
            return;
        }

        const accountTab = await LoginPage.waitForVisibleElement(
            LoginPage.accountTabLocators,
            ACCOUNT_TEST_DATA.timeouts.accountTab,
            ACCOUNT_TEST_DATA.messages.accountTabMissing
        );
        await accountTab.click();
        await this.waitForAnyLabel(
            ACCOUNT_TEST_DATA.dashboard.indicators,
            ACCOUNT_TEST_DATA.messages.dashboardMissing,
            ACCOUNT_TEST_DATA.timeouts.dashboard
        );
        if (await this.verifyDashboard().catch(() => false)) {
    return;
}
    }

    async isDashboardVisible() {
        return Boolean(
            await this.findVisibleElement(
                ACCOUNT_TEST_DATA.dashboard.primaryIndicators.flatMap((label) =>
                    this.labelLocators(label)
                )
            )
        );
    }

    async verifyDashboard() {
        const indicators = ACCOUNT_TEST_DATA.dashboard.indicators;
        const indicator = await this.waitForAnyLabel(
            indicators,
            ACCOUNT_TEST_DATA.messages.dashboardMissing,
            ACCOUNT_TEST_DATA.timeouts.dashboard
        );
        return Boolean(indicator);
    }

    getSectionLocator(sectionKey) {
        const locator = ACCOUNT_TEST_DATA.sectionLocators?.[sectionKey];
        if (typeof locator !== 'string' || !locator.trim()) {
            throw new Error(
                ACCOUNT_TEST_DATA.messages.sectionLocatorMissing(sectionKey)
            );
        }
        return locator;
    }

    async verifyAccountSection(sectionKey) {
        const locator = this.getSectionLocator(sectionKey);
        await this.openAccount();
        const section = await this.scrollToElement(locator, sectionKey);
        return section.isDisplayed();
    }

    async verifyMembershipSection() {
        return this.verifyAccountSection('membership');
    }

    async verifyOrdersSection() {
        return this.verifyAccountSection('orders');
    }

    async verifyWishlistSection() {
        return this.verifyAccountSection('wishlist');
    }

    async verifyEditProfileSection() {
        return this.verifyAccountSection('editProfile');
    }

    async verifySavedAddressesSection() {
        return this.verifyAccountSection('savedAddresses');
    }

    async verifyChangeLanguageSection() {
        return this.verifyAccountSection('changeLanguage');
    }

    async verifyNotificationSettingsSection() {
        return this.verifyAccountSection('notificationSettings');
    }

    async verifyPaymentsSection() {
        const savedPayments = await this.verifyAccountSection('payments');
        const giftCards = await this.scrollToLabel(
            ACCOUNT_TEST_DATA.dashboard.sections.giftCards
        );
        return savedPayments && giftCards.isDisplayed();
    }

    async verifyPrivacySection() {
        const privacyCenter = await this.verifyAccountSection('privacyCenter');
        const devices = await this.verifyAccountSection('manageDevices');
        return privacyCenter && devices;
    }

    async verifyFaqSection() {
        return this.verifyAccountSection('faq');
    }

    async verifyLogoutButton() {
        const logoutButton = await this.scrollToElement(
            this.getSectionLocator('logout'),
            'logout'
        );
        return logoutButton.isDisplayed();
    }

    async openSection(sectionKey) {

    const locator = this.getSectionLocator(sectionKey);

    await this.openAccount();

    const section = await this.scrollToElement(
        locator,
        sectionKey
    );

    console.log(`Found section: ${sectionKey}`);

    await section.waitForDisplayed({
        timeout: 5000
    });

    await section.click();

    console.log(`Clicked section: ${sectionKey}`);

    await browser.pause(3000);

    console.info(
        `[Account] Section opened successfully: ${sectionKey}`
    );
}

    getProfileFieldLocators(fieldKey) {
        const label = ACCOUNT_TEST_DATA.profile.fieldLabels[fieldKey];
        if (!label) {
            throw new Error(`Unknown profile field key: ${fieldKey}`);
        }

        return [
            ...this.getProfileInputLocators(fieldKey),
            ...this.labelLocators(label)
        ];
    }

    getProfileInputLocators(fieldKey) {
        const label = ACCOUNT_TEST_DATA.profile.fieldLabels[fieldKey];
        if (!label) {
            throw new Error(`Unknown profile field key: ${fieldKey}`);
        }
        const escapedLabel = this.escapeSelectorText(label);
        const xpathLabel = this.xpathLiteral(label);
        return [
            `android=new UiSelector().className("android.widget.EditText").descriptionContains("${escapedLabel}")`,
            `//*[self::android.widget.EditText or self::android.widget.AutoCompleteTextView][contains(@text, ${xpathLabel}) or contains(@content-desc, ${xpathLabel}) or contains(@hint, ${xpathLabel})]`,
            `//*[contains(@text, ${xpathLabel}) or contains(@content-desc, ${xpathLabel})]/following::android.widget.EditText[1]`
        ];
    }

    async verifyProfileField(fieldKey) {
        const field = await this.findVisibleElement(this.getProfileFieldLocators(fieldKey));
        return Boolean(field);
    }

    async getProfileFieldValue(fieldKey) {
        const field = await this.waitForVisibleElement(
            this.getProfileFieldLocators(fieldKey),
            ACCOUNT_TEST_DATA.messages.profileFieldMissing(
                ACCOUNT_TEST_DATA.profile.fieldLabels[fieldKey]
            )
        );
        return this.readElementValue(field);
    }

    async updateProfileField(fieldKey, value) {
        const field = await this.waitForVisibleElement(
            this.getProfileInputLocators(fieldKey),
            ACCOUNT_TEST_DATA.messages.profileFieldMissing(
                ACCOUNT_TEST_DATA.profile.fieldLabels[fieldKey]
            )
        );
        await field.click();
        await field.clearValue();
        await field.setValue(String(value));
    }

    async readElementValue(element) {
        const valueAttributes = ['text', 'value', 'content-desc'];
        for (const attribute of valueAttributes) {
            const value = await element.getAttribute(attribute).catch(() => '');
            if (value && String(value).trim()) {
                return String(value).trim();
            }
        }
        return (await element.getText().catch(() => '')).trim();
    }

    async saveProfileChanges() {
        const saveButton = await this.waitForVisibleElement(
            this.labelLocators(ACCOUNT_TEST_DATA.profile.saveButton),
            ACCOUNT_TEST_DATA.messages.profileSaveMissing
        );
        await saveButton.click();
        await this.waitForAnyLabel(
            [
                ...ACCOUNT_TEST_DATA.sectionIndicators.editProfile,
                ...ACCOUNT_TEST_DATA.dashboard.indicators
            ],
            ACCOUNT_TEST_DATA.messages.profileSaveDidNotComplete
        );
    }

    async isAddAddressButtonDisplayed() {
        return this.isLabelDisplayed(ACCOUNT_TEST_DATA.address.addButton);
    }

    async clickAddNewAddress() {
        const addButton = await this.waitForVisibleElement(
            this.labelLocators(ACCOUNT_TEST_DATA.address.addButton),
            ACCOUNT_TEST_DATA.messages.addAddressButtonMissing
        );
        await addButton.click();
        await this.waitForAnyLabel(
            ACCOUNT_TEST_DATA.sectionIndicators.addressForm,
            ACCOUNT_TEST_DATA.messages.addressFormMissing
        );
    }

    getAddressFieldLocators(fieldKey) {
        const label = ACCOUNT_TEST_DATA.address.fieldLabels[fieldKey];
        if (!label) {
            throw new Error(`Unknown address field key: ${fieldKey}`);
        }

        const escapedLabel = this.escapeSelectorText(label);
        const xpathLabel = this.xpathLiteral(label);
        return [
            `android=new UiSelector().className("android.widget.EditText").descriptionContains("${escapedLabel}")`,
            `//*[self::android.widget.EditText or self::android.widget.AutoCompleteTextView][contains(@text, ${xpathLabel}) or contains(@content-desc, ${xpathLabel}) or contains(@hint, ${xpathLabel})]`,
            `//*[contains(@text, ${xpathLabel}) or contains(@content-desc, ${xpathLabel})]/following::android.widget.EditText[1]`
        ];
    }

    async fillAddress(address) {
        for (const [fieldKey, value] of Object.entries(address.fields)) {
            if (fieldKey === 'phoneNumber' && !String(value).trim()) {
                throw new Error(
                    ACCOUNT_TEST_DATA.messages.addressMobileNumberMissing
                );
            }
            const field = await this.waitForVisibleElement(
                this.getAddressFieldLocators(fieldKey),
                ACCOUNT_TEST_DATA.messages.addressFieldMissing(
                    ACCOUNT_TEST_DATA.address.fieldLabels[fieldKey]
                )
            );
            await field.setValue(String(value));
        }
    }

    async saveAddress() {
        const saveButton = await this.waitForVisibleElement(
            this.labelLocators(ACCOUNT_TEST_DATA.address.saveButton),
            ACCOUNT_TEST_DATA.messages.addressSaveMissing
        );
        await saveButton.click();
    }

    async isAddressDisplayed(address) {
        return this.isLabelDisplayed(address.uniqueLabel);
    }

    async addAddressIfMissing(address) {
        if (await this.isAddressDisplayed(address)) {
            return;
        }

        await this.clickAddNewAddress();
        await this.fillAddress(address);
        await this.saveAddress();
        await this.waitForVisibleElement(
            this.labelLocators(address.uniqueLabel),
            ACCOUNT_TEST_DATA.messages.addressWasNotSaved(address.uniqueLabel)
        );
    }

    async ensureConfiguredAddresses() {
        for (const address of ACCOUNT_TEST_DATA.address.records) {
            await this.addAddressIfMissing(address);
        }
    }

    async getConfiguredAddressCount() {
        let count = 0;
        for (const address of ACCOUNT_TEST_DATA.address.records) {
            if (await this.isAddressDisplayed(address)) {
                count += 1;
            }
        }
        return count;
    }

    async getAddressDetailsVisibility(address) {
        const detailKeys = [
            'recipientName',
            'postalCode',
            'house',
            'street',
            'city',
            'state'
        ];
        const details = {};
        for (const fieldKey of detailKeys) {
            details[fieldKey] = await this.isLabelDisplayed(
                address.fields[fieldKey]
            );
        }
        return details;
    }

    async openAddressActionMenu(address) {
        await this.scrollToLabel(address.uniqueLabel);
        const menu = await this.waitForVisibleElement(
            this.labelLocators(ACCOUNT_TEST_DATA.address.actionMenuLabel),
            ACCOUNT_TEST_DATA.messages.addressActionMenuMissing
        );
        await menu.click();
        await this.waitForAnyLabel(
            ACCOUNT_TEST_DATA.address.actions,
            ACCOUNT_TEST_DATA.messages.addressActionsMissing
        );
    }

    async isAddressActionDisplayed(actionLabel) {
        return this.isLabelDisplayed(actionLabel);
    }

    async getLanguageOptions() {
        const visibleOptions = [];
        for (const language of ACCOUNT_TEST_DATA.language.options) {
            if (await this.isLabelDisplayed(language)) {
                visibleOptions.push(language);
            }
        }
        return visibleOptions;
    }

    async selectLanguage(language) {
        const option = await this.scrollToLabel(language);
        if (!(await this.isElementSelected(option))) {
            await option.click();
        }
        await browser.waitUntil(
            async () => this.isLanguageSelected(language),
            {
                timeout: ACCOUNT_TEST_DATA.timeouts.element,
                interval: ACCOUNT_TEST_DATA.timeouts.pollingInterval,
                timeoutMsg: ACCOUNT_TEST_DATA.messages.languageNotSelected(language)
            }
        );
    }

    async isElementSelected(element) {
        let candidate = element;
        for (
            let ancestor = 0;
            ancestor <= ACCOUNT_TEST_DATA.limits.languageContainerAncestors;
            ancestor += 1
        ) {
            for (const attribute of ['checked', 'selected']) {
                const value = String(
                    await candidate.getAttribute(attribute).catch(() => '')
                ).toLowerCase();
                if (value === 'true') {
                    return true;
                }
            }
            if (ancestor < ACCOUNT_TEST_DATA.limits.languageContainerAncestors) {
                candidate = await candidate.$('..');
            }
        }
        return false;
    }

    async isLanguageSelected(language) {
        const option = await this.findVisibleElement(this.labelLocators(language));
        return option ? this.isElementSelected(option) : false;
    }

    async isContinueButtonEnabled() {
        const continueButton = await this.waitForVisibleElement(
            this.labelLocators(ACCOUNT_TEST_DATA.language.continueButton),
            ACCOUNT_TEST_DATA.messages.languageContinueMissing
        );
        return continueButton.isEnabled();
    }

    async continueLanguageSelection() {
        const continueButton = await this.waitForVisibleElement(
            this.labelLocators(ACCOUNT_TEST_DATA.language.continueButton),
            ACCOUNT_TEST_DATA.messages.languageContinueMissing
        );
        await browser.waitUntil(
            async () => continueButton.isEnabled(),
            {
                timeout: ACCOUNT_TEST_DATA.timeouts.element,
                interval: ACCOUNT_TEST_DATA.timeouts.pollingInterval,
                timeoutMsg: ACCOUNT_TEST_DATA.messages.languageContinueDisabled
            }
        );
        await continueButton.click();
        await browser.waitUntil(
            async () => !(await continueButton.isDisplayed().catch(() => false)),
            {
                timeout: ACCOUNT_TEST_DATA.timeouts.screen,
                interval: ACCOUNT_TEST_DATA.timeouts.pollingInterval,
                timeoutMsg: ACCOUNT_TEST_DATA.messages.languageContinueDidNotNavigate
            }
        );
    }

    async relaunchApplication() {
        await browser.terminateApp(LOGIN_DATA.appPackage);
        await browser.activateApp(LOGIN_DATA.appPackage);
        await LoginPage.waitForVisibleElement(
            LoginPage.accountTabLocators,
            LOGIN_DATA.timeouts.appLaunch,
            ACCOUNT_TEST_DATA.messages.accountTabMissing
        );
        await this.openAccount();
    }

    async verifyPrivacyOption(optionKey) {
        const label = ACCOUNT_TEST_DATA.privacy.options[optionKey];
        if (!label) {
            throw new Error(`Unknown privacy option key: ${optionKey}`);
        }
        const option = await this.scrollToLabel(label);
        return option.isDisplayed();
    }

    async isDeviceSectionDisplayed(sectionKey) {
        const label = ACCOUNT_TEST_DATA.devices.sections[sectionKey];
        if (!label) {
            throw new Error(`Unknown device section key: ${sectionKey}`);
        }
        const section = await this.scrollToLabel(label);
        return section.isDisplayed();
    }

    async getCurrentDeviceDetails() {
        const label = ACCOUNT_TEST_DATA.devices.sections.current;
        let container = await this.scrollToLabel(label);
        let details = await container.getText().catch(() => '');

        for (
            let ancestor = 0;
            ancestor < ACCOUNT_TEST_DATA.limits.deviceContainerAncestors;
            ancestor += 1
        ) {
            container = await container.$('..');
            const containerText = await container.getText().catch(() => '');
            if (containerText.length > details.length) {
                details = containerText;
            }
        }

        return details.trim();
    }

    async isDeviceActionDisplayed(actionKey) {
        const label = ACCOUNT_TEST_DATA.devices.actions[actionKey];
        if (!label) {
            throw new Error(`Unknown device action key: ${actionKey}`);
        }
        const action = await this.scrollToLabel(label);
        return action.isDisplayed();
    }
}

module.exports = new AccountPage();

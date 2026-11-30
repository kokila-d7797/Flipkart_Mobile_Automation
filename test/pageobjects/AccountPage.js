const { $, $$, browser, expect } = require('@wdio/globals');
const LoginPage = require('./LoginPage');
class AccountPage {

    constructor() {

        this.greetingText =
            'android=new UiSelector().textStartsWith("Hey")';

        this.membershipBanner =
            'android=new UiSelector().textContains("member")';

        this.ordersCard =
            'android=new UiSelector().textContains("Orders")';

        this.wishlistCard =
            'android=new UiSelector().textContains("Wishlist")';

        this.editProfile =
            'android=new UiSelector().textContains("Edit profile")';

        this.savedAddresses =
            'android=new UiSelector().textContains("Saved addresses")';

        this.changeLanguage =
            'android=new UiSelector().textContains("Change language")';

        this.notificationSettings =
            'android=new UiSelector().textContains("Notification settings")';

        this.giftCard =
            'android=new UiSelector().textContains("Gift card")';

        this.savedPaymentMethods =
            'android=new UiSelector().textContains("Saved payment methods")';

        this.privacyCenter =
            'android=new UiSelector().textContains("Privacy center")';

        this.manageDevices =
            'android=new UiSelector().textContains("Manage devices")';

        this.faq =
            'android=new UiSelector().textContains("FAQs")';

        this.terms =
            'android=new UiSelector().textContains("Terms")';

        this.logoutButton =
            'android=new UiSelector().textContains("Log out")';
    }

    async openAccount() {

    const account = await LoginPage.waitForVisibleElement(
        LoginPage.accountTabLocators,
        15000,
        'Account tab not displayed'
    );

    await account.click();

    console.log('Account tab opened');
}

    async scrollToText(text) {
        const locator = `android=new UiSelector().textContains("${text}")`;
        const { width, height } = await browser.getWindowSize();
        const x = Math.round(width / 2);
        const startY = Math.round(height * 0.8);
        const endY = Math.round(height * 0.3);

        for (let attempt = 0; attempt < 8; attempt++) {
            const [element] = await $$(locator);
            if (element && await element.isDisplayed()) {
                return element;
            }

            await browser.performActions([{
                type: 'pointer',
                id: 'account-scroll',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x, y: startY },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pause', duration: 100 },
                    { type: 'pointerMove', duration: 500, x, y: endY },
                    { type: 'pointerUp', button: 0 }
                ]
            }]);
            await browser.releaseActions();
        }

        throw new Error(`Text "${text}" was not displayed after scrolling`);
    }

    async verifyDashboard() {
        await expect($(this.greetingText)).toBeDisplayed();
    }

    async verifyMembershipSection() {
        await expect($(this.membershipBanner)).toBeDisplayed();
    }

    async verifyOrdersSection() {
        await expect($(this.ordersCard)).toBeDisplayed();
    }

    async verifyWishlistSection() {
        await expect($(this.wishlistCard)).toBeDisplayed();
    }

    async verifyEditProfileSection() {
        await this.scrollToText('Edit profile');
        await expect($(this.editProfile)).toBeDisplayed();
    }

    async verifySavedAddressesSection() {
        await this.scrollToText('Saved addresses');
        await expect($(this.savedAddresses)).toBeDisplayed();
    }

    async verifyChangeLanguageSection() {
        await this.scrollToText('Change language');
        await expect($(this.changeLanguage)).toBeDisplayed();
    }

    async verifyNotificationSettingsSection() {
        await this.scrollToText('Notification settings');
        await expect($(this.notificationSettings)).toBeDisplayed();
    }

    async verifyPaymentsSection() {
        await this.scrollToText('Saved payment methods');
        await expect($(this.savedPaymentMethods)).toBeDisplayed();
        await expect($(this.giftCard)).toBeDisplayed();
    }

    async verifyPrivacySection() {
        await this.scrollToText('Manage devices');

        await expect($(this.manageDevices))
            .toBeDisplayed();

        await expect($(this.privacyCenter))
            .toBeDisplayed();
    }

    async verifyFaqSection() {
        await this.scrollToText('FAQs');

        await expect($(this.faq))
            .toBeDisplayed();
    }

    async verifyLogoutButton() {

    for (let i = 0; i < 8; i++) {

        const logoutElements = await $$(
            'android=new UiSelector().textContains("Log out")'
        );

        if (logoutElements.length > 0 &&
            await logoutElements[0].isDisplayed()) {
            await expect(logoutElements[0]).toBeDisplayed();
            return;
        }

        await browser.swipe({
            direction: 'up',
            percent: 0.7
        });
    }

    throw new Error('Logout button not found');
}
}

module.exports = new AccountPage();
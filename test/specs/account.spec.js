const LoginPage = require('../pageobjects/LoginPage');
const AccountPage = require('../pageobjects/AccountPage');

describe('Account Module Validation', () => {
    before(async () => {
    await LoginPage.ensureLoggedIn(false);
    await AccountPage.openAccount();
    });

    it('ACCOUNT_01 - Verify Account Dashboard', async () => {
        await AccountPage.verifyDashboard();
    });

    it('ACCOUNT_02 - Verify Membership Section', async () => {
        await AccountPage.verifyMembershipSection();
    });

    it('ACCOUNT_03 - Verify Orders Section', async () => {
        await AccountPage.verifyOrdersSection();
    });

    it('ACCOUNT_04 - Verify Wishlist Section', async () => {
        await AccountPage.verifyWishlistSection();
    });

    it('ACCOUNT_05 - Verify Edit Profile Section', async () => {
        await AccountPage.verifyEditProfileSection();
    });

    it('ACCOUNT_06 - Verify Saved Address Section', async () => {
        await AccountPage.verifySavedAddressesSection();
    });

    it('ACCOUNT_07 - Verify Change Language Section', async () => {
        await AccountPage.verifyChangeLanguageSection();
    });

    it('ACCOUNT_08 - Verify Notification Settings Section', async () => {
        await AccountPage.verifyNotificationSettingsSection();
    });

    it('ACCOUNT_09 - Verify Payments Section', async () => {
        await AccountPage.verifyPaymentsSection();
    });

    it('ACCOUNT_10 - Verify Privacy Section', async () => {
        await AccountPage.verifyPrivacySection();
    });

    it('ACCOUNT_11 - Verify FAQ Section', async () => {
        await AccountPage.verifyFaqSection();
    });

    it('ACCOUNT_12 - Verify Logout Button', async () => {
        await AccountPage.verifyLogoutButton();
    });

});

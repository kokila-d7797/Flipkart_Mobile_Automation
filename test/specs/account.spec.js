const { expect } = require('@wdio/globals');
const LoginPage = require('../pageobjects/LoginPage');
const AccountPage = require('../pageobjects/AccountPage');
const { ACCOUNT_TEST_DATA } = require('../testData/AccountTestData');

const accountSectionTestIds = [
    'ACCOUNT_02',
    'ACCOUNT_03',
    'ACCOUNT_04',
    'ACCOUNT_05',
    'ACCOUNT_06',
    'ACCOUNT_07',
    'ACCOUNT_08',
    'ACCOUNT_09',
    'ACCOUNT_10',
    'ACCOUNT_11'
];

const privacyOptionTestIds = [
    'PRIVACY_01',
    'PRIVACY_02',
    'PRIVACY_03',
    'PRIVACY_04',
    'PRIVACY_05',
    'PRIVACY_06'
];

describe('Account Module Validation', () => {
    before(async () => {
        await LoginPage.ensureLoggedIn(false);
        await AccountPage.openAccount();
    });

    describe('Account dashboard', () => {
        it('ACCOUNT_01 - Verify Account Dashboard', async () => {
            expect(await AccountPage.verifyDashboard()).toBe(true);
        });

        ACCOUNT_TEST_DATA.dashboard.sectionScenarios.forEach((scenario, index) => {
            it(`${accountSectionTestIds[index]} - Verify ${scenario.name}`, async () => {
                expect(await AccountPage.verifyAccountSection(scenario.key)).toBe(true);
            });
        });

        it('ACCOUNT_12 - Verify FAQ section', async () => {
            expect(await AccountPage.verifyFaqSection()).toBe(true);
        });

        it('ACCOUNT_13 - Verify Logout button visibility', async () => {
            expect(await AccountPage.verifyLogoutButton()).toBe(true);
        });
    });

    describe('Edit profile', () => {

    before(async () => {

        await AccountPage.openAccount();
        await AccountPage.openSection('editProfile');
    });

        ACCOUNT_TEST_DATA.profile.fieldKeys.forEach((fieldKey, index) => {
            it(`EDIT_PROFILE_0${index + 1} - Verify ${ACCOUNT_TEST_DATA.profile.fieldLabels[fieldKey]} field`, async () => {
                expect(await AccountPage.verifyProfileField(fieldKey)).toBe(true);
            });
        });

        it('EDIT_PROFILE_05 - Update First Name and Last Name; verify profile details persist', async () => {
            const { firstName, lastName } = ACCOUNT_TEST_DATA.profile.updatedValues;
            await AccountPage.updateProfileField('firstName', firstName);
            await AccountPage.updateProfileField('lastName', lastName);
            await AccountPage.saveProfileChanges();

            await AccountPage.openAccount();
            await AccountPage.openSection('editProfile');

            expect(await AccountPage.getProfileFieldValue('firstName')).toBe(firstName);
            expect(await AccountPage.getProfileFieldValue('lastName')).toBe(lastName);
            expect(await AccountPage.verifyProfileField('mobileNumber')).toBe(true);
            expect(await AccountPage.verifyProfileField('email')).toBe(true);
        });
    });

    describe('Saved addresses', () => {
        before(async () => {
        await driver.back().catch(() => {});
            await AccountPage.openAccount();
            await AccountPage.openSection('savedAddresses');
        });

        it('ADDRESS_01 - Verify Add New Address button', async () => {
            expect(await AccountPage.isAddAddressButtonDisplayed()).toBe(true);
        });

        it('ADDRESS_02 - Add new addresses and verify they are displayed', async () => {
            await AccountPage.ensureConfiguredAddresses();
            for (const address of ACCOUNT_TEST_DATA.address.records) {
                expect(await AccountPage.isAddressDisplayed(address)).toBe(true);
            }
        });

        it('ADDRESS_03 - Verify multiple addresses and displayed details', async () => {
            await AccountPage.ensureConfiguredAddresses();
            expect(await AccountPage.getConfiguredAddressCount()).toBeGreaterThanOrEqual(
                ACCOUNT_TEST_DATA.expected.minimumSavedAddresses
            );

            for (const address of ACCOUNT_TEST_DATA.address.records) {
                const visibleDetails =
                    await AccountPage.getAddressDetailsVisibility(address);
                for (const isVisible of Object.values(visibleDetails)) {
                    expect(isVisible).toBe(true);
                }
            }
        });

        it('ADDRESS_04 - Verify address action menu', async () => {
            await AccountPage.ensureConfiguredAddresses();
            await AccountPage.openAddressActionMenu(
                ACCOUNT_TEST_DATA.address.records[0]
            );
            for (const action of ACCOUNT_TEST_DATA.address.actions) {
                expect(await AccountPage.isAddressActionDisplayed(action)).toBe(true);
            }
        });
    });

    describe('Change language', () => {
        before(async () => {
            await driver.back().catch(() => {});
            await AccountPage.openAccount();
            await AccountPage.openSection('changeLanguage');
        });

        it('LANGUAGE_01 - Verify language list is displayed', async () => {
            const options = await AccountPage.getLanguageOptions();
            expect(options.length).toBeGreaterThan(0);
        });

        it('LANGUAGE_02 - Change and verify selected language', async () => {
            await AccountPage.selectLanguage(ACCOUNT_TEST_DATA.language.selected);
            expect(
                await AccountPage.isLanguageSelected(
                    ACCOUNT_TEST_DATA.language.selected
                )
            ).toBe(true);
        });

        it('LANGUAGE_03 - Verify Continue button functionality', async () => {
            await AccountPage.selectLanguage(ACCOUNT_TEST_DATA.language.selected);
            expect(await AccountPage.isContinueButtonEnabled()).toBe(true);
            await AccountPage.continueLanguageSelection();
        });

        it('LANGUAGE_04 - Verify selected language persists after app relaunch', async () => {
            await AccountPage.selectLanguage(ACCOUNT_TEST_DATA.language.selected);
            await AccountPage.continueLanguageSelection();
            await AccountPage.relaunchApplication();
            await AccountPage.openSection('changeLanguage');

            expect(
                await AccountPage.isLanguageSelected(
                    ACCOUNT_TEST_DATA.language.selected
                )
            ).toBe(true);
        });
    });

    describe('Privacy center', () => {
        before(async () => {
            await driver.back().catch(() => {});
            await AccountPage.openAccount();
            await AccountPage.openSection('Privacy Center');
        });

        ACCOUNT_TEST_DATA.privacy.optionKeys.forEach((optionKey, index) => {
            it(`${privacyOptionTestIds[index]} - Verify ${ACCOUNT_TEST_DATA.privacy.options[optionKey]} option`, async () => {
                expect(await AccountPage.verifyPrivacyOption(optionKey)).toBe(true);
            });
        });
    });
});
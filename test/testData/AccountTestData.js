const { LOGIN_DATA } = require('./loginTestData');

const addressMobileNumber =
    process.env.FLIPKART_TEST_ADDRESS_MOBILE_NUMBER ||
    LOGIN_DATA.mobileNumber;

const ACCOUNT_TEST_DATA = {
    timeouts: {
        pollingInterval: 500,
        element: 15000,
        screen: 30000,
        accountTab: 10000,
        dashboard: 10000,
        sectionOpen: 10000
    },

    limits: {
        scrolls: 5,
        deviceContainerAncestors: 3,
        languageContainerAncestors: 1
    },

    scrolling: {
        pointerId: 'account-page-scroll',
        pointerType: 'touch',
        button: 0,
        xRatio: 0.5,
        startYRatio: 0.8,
        endYRatio: 0.3,
        moveDuration: 0,
        swipeDuration: 500,
        searchDirections: ['up', 'down']
    },

    dashboard: {
        primaryIndicators: ['Hey'],
        indicators: [
            'Hey',
            'Orders',
            'Wishlist',
            'member'
        ],
        sections: {
            membership: 'member',
            orders: 'Orders',
            wishlist: 'Wishlist',
            editProfile: 'Edit profile',
            savedAddresses: 'Saved addresses',
            changeLanguage: 'Change language',
            notificationSettings: 'Notification settings',
            payments: 'Saved payment methods',
            giftCards: 'Gift card',
            privacyCenter: 'Privacy center',
            manageDevices: 'Manage devices',
            faq: 'FAQs',
            logout: 'Log out'
        },
        sectionScenarios: [
            { key: 'membership', name: 'Membership section' },
            { key: 'orders', name: 'Orders section' },
            { key: 'wishlist', name: 'Wishlist section' },
            { key: 'editProfile', name: 'Edit Profile section' },
            { key: 'savedAddresses', name: 'Saved Address section' },
            { key: 'changeLanguage', name: 'Change Language section' },
            { key: 'notificationSettings', name: 'Notification Settings section' },
            { key: 'payments', name: 'Payments section' },
            { key: 'privacyCenter', name: 'Privacy Center section' },
            { key: 'manageDevices', name: 'Manage Devices section' }
        ]
    },

    sectionLocators: {
        membership: 'android=new UiSelector().textContains("member")',
        orders: '//android.view.ViewGroup[@content-desc="My Orders"]',
        wishlist: '//android.widget.TextView[@text="Wishlist"]',
        editProfile: '//android.widget.TextView[@text="Edit profile"]',
        savedAddresses: '//android.widget.TextView[@text="Saved addresses"]',
        changeLanguage: '//android.widget.TextView[@text="Change language"]',
        notificationSettings: '//android.widget.TextView[@text="Notification settings"]',
        payments: '//android.widget.TextView[@text="Saved payment methods"]',
        privacyCenter: '//android.view.ViewGroup[@content-desc="Privacy center"]',
        manageDevices: '//android.view.ViewGroup[@content-desc="Manage devices, 32 active devices"]',
        faq: '//android.widget.TextView[@text="FAQs"]',
        logout: '//android.widget.TextView[@text="Log out"]'
    },

    sectionIndicators: {
        editProfile: ['First name', 'Last name', 'Mobile number', 'Email'],
        savedAddresses: ['+ Add new'],
        changeLanguage: ['English', 'हिन्दी', 'Continue'],
        notificationSettings: ['Notification settings'],
        payments: ['Saved payment methods', 'Gift card'],
        privacyCenter: [ 'Privacy center',
            'Privacy policy',
            'Request my data',
            'Consent management',
            'Grievance redressal',
            'Deactivate my account',
            'Delete my account'
        ],
        manageDevices: ['Current device', 'This device', 'Log out all devices'],
        faq: ['FAQs'],
        addressForm: ['Pincode', 'Postal code', 'Name', '10-digit mobile number']
    },

    profile: {
        fieldLabels: {
            firstName: 'First name',
            lastName: 'Last name',
            mobileNumber: 'Mobile number',
            email: 'Email'
        },
        fieldKeys: ['firstName', 'lastName', 'mobileNumber', 'email'],
        updatedValues: {
            firstName: process.env.FLIPKART_TEST_FIRST_NAME || 'Automation',
            lastName: process.env.FLIPKART_TEST_LAST_NAME || 'Tester'
        },
        saveButton: 'Save'
    },

    address: {
        addButton: 'Add new address',
        saveButton: 'Save',
        actionMenuLabel: 'More options',
        actions: ['Edit', 'Delete'],
        fieldLabels: {
            recipientName: 'Name',
            phoneNumber: '10-digit mobile number',
            postalCode: 'Pincode',
            house: 'Flat, House no., Building, Company, Apartment',
            street: 'Area, Street, Sector, Village',
            landmark: 'Landmark',
            city: 'Town/City/District',
            state: 'State'
        },
        records: [
            {
                uniqueLabel: process.env.FLIPKART_TEST_ADDRESS_STREET_ONE ||
                    'Automation Test Road One',
                fields: {
                    recipientName: process.env.FLIPKART_TEST_ADDRESS_NAME ||
                        'Automation Tester',
                    phoneNumber: addressMobileNumber,
                    postalCode: process.env.FLIPKART_TEST_ADDRESS_PINCODE || '560001',
                    house: process.env.FLIPKART_TEST_ADDRESS_HOUSE_ONE ||
                        'Automation Test Building One',
                    street: process.env.FLIPKART_TEST_ADDRESS_STREET_ONE ||
                        'Automation Test Road One',
                    landmark: process.env.FLIPKART_TEST_ADDRESS_LANDMARK ||
                        'Automation Test Landmark',
                    city: process.env.FLIPKART_TEST_ADDRESS_CITY || 'Bengaluru',
                    state: process.env.FLIPKART_TEST_ADDRESS_STATE || 'Karnataka'
                }
            },
            {
                uniqueLabel: process.env.FLIPKART_TEST_ADDRESS_STREET_TWO ||
                    'Automation Test Road Two',
                fields: {
                    recipientName: process.env.FLIPKART_TEST_ADDRESS_NAME ||
                        'Automation Tester',
                    phoneNumber: addressMobileNumber,
                    postalCode: process.env.FLIPKART_TEST_ADDRESS_PINCODE || '560001',
                    house: process.env.FLIPKART_TEST_ADDRESS_HOUSE_TWO ||
                        'Automation Test Building Two',
                    street: process.env.FLIPKART_TEST_ADDRESS_STREET_TWO ||
                        'Automation Test Road Two',
                    landmark: process.env.FLIPKART_TEST_ADDRESS_LANDMARK ||
                        'Automation Test Landmark',
                    city: process.env.FLIPKART_TEST_ADDRESS_CITY || 'Bengaluru',
                    state: process.env.FLIPKART_TEST_ADDRESS_STATE || 'Karnataka'
                }
            }
        ]
    },

    language: {
        options: [
            'English',
            'हिन्दी',
            'ಕನ್ನಡ',
            'తెలుగు',
            'தமிழ்',
            'മലയാളം',
            'বাংলা',
            'मराठी'
        ],
        selected: process.env.FLIPKART_TEST_LANGUAGE || 'English',
        continueButton: 'Continue'
    },

    privacy: {
        options: {
            privacyPolicy: 'Privacy Policy',
            requestMyData: 'Request My Data',
            consentManagement: 'Consent Management',
            grievanceRedressal: 'Grievance Redressal',
            deactivateAccount: 'Deactivate My Account',
            deleteAccount: 'Delete My Account'
        },
        optionKeys: [
            'privacyPolicy',
            'requestMyData',
            'consentManagement',
            'grievanceRedressal',
            'deactivateAccount',
            'deleteAccount'
        ]
    },

    devices: {
        sections: {
            current: 'This device',
            other: 'Other devices'
        },
        actions: {
            logout: 'Log out',
            logoutAll: 'Log out all devices'
        }
    },

    messages: {
        accountTabMissing: 'Account tab was not displayed',
        dashboardMissing: 'Account dashboard was not displayed',
        sectionLocatorMissing: (sectionKey) =>
            `No AccountTestData.sectionLocators entry is configured for "${sectionKey}"`,
        sectionIndicatorMissing: (sectionKey) =>
            `No AccountTestData.sectionIndicators entry is configured for "${sectionKey}"`,
        sectionDidNotOpen: (label) => `Account section "${label}" did not open`,
        sectionNotFound: (sectionKey, locator, attempts) =>
            `Account section "${sectionKey}" was not found with locator "${locator}" after ${attempts} swipe attempts`,
        profileFieldMissing: (label) => `Profile field "${label}" was not displayed`,
        profileSaveMissing: 'Profile Save button was not displayed',
        profileSaveDidNotComplete: 'Profile screen was not displayed after saving',
        addAddressButtonMissing: 'Add new address button was not displayed',
        addressFormMissing: 'Add address form was not displayed',
        addressFieldMissing: (label) => `Address field "${label}" was not displayed`,
        addressMobileNumberMissing:
            'Set FLIPKART_TEST_ADDRESS_MOBILE_NUMBER or FLIPKART_MOBILE_NUMBER before adding test addresses',
        addressSaveMissing: 'Address Save button was not displayed',
        addressWasNotSaved: (label) => `Saved address "${label}" was not displayed`,
        addressActionMenuMissing: 'Address action menu button was not displayed',
        addressActionsMissing: 'Address actions were not displayed',
        languageContinueMissing: 'Language Continue button was not displayed',
        languageContinueDisabled: 'Language Continue button did not become enabled',
        languageNotSelected: (language) => `Language "${language}" was not selected`,
        languageContinueDidNotNavigate:
            'Continue did not leave the language selection screen'
    },

    expected: {
        minimumSavedAddresses: 2
    }
};

module.exports = { ACCOUNT_TEST_DATA };

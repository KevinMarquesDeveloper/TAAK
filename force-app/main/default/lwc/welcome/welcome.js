
import { LightningElement, wire } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';

import USER_ID from '@salesforce/user/Id';
import FIRST_NAME from '@salesforce/schema/User.FirstName';
import LAST_NAME from '@salesforce/schema/User.LastName';

export default class Welcome extends LightningElement {

    @wire(getRecord, {
        recordId: USER_ID,
        fields: [FIRST_NAME, LAST_NAME]
    })
    user;

    get userName() {
        return getFieldValue(this.user?.data, FIRST_NAME)
            || getFieldValue(this.user?.data, LAST_NAME)
            || '';
    }

    get greeting() {
        const hour = new Date().getHours();

        if (hour < 12) {
            return 'Bom dia';
        }

        if (hour < 18) {
            return 'Boa tarde';
        }

        return 'Boa noite';
    }

    get welcomeMessage() {
        return this.userName
            ? `${this.greeting}, ${this.userName}!`
            : `${this.greeting}!`;
    }
}

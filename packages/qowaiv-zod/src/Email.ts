import { EmailAddress } from '@qowaiv/qowaiv';
import { QowaivIssueCode } from './QowaivError';
import { svo, type SvoCheck } from './Svo';

const ipBased: SvoCheck<EmailAddress> = {
    code: QowaivIssueCode.invalidEmailAddressIpBased,
    message: 'IP-based email address not allowed',
    test: (email) => !email.isIPBased,
};

const singleLabelDomain: SvoCheck<EmailAddress> = {
    code: QowaivIssueCode.invalidEmailAddressSingleLabelDomain,
    message: 'Single label domain email address not allowed',
    test: (email) => !email.hasSingleLabelDomain,
};

export const email = () =>
    svo({
        type: EmailAddress,
        fromJson: EmailAddress.fromJSON,
        code: QowaivIssueCode.invalidEmailAddress,
        checks: { ipBased, singleLabelDomain },
        methods: {
            ipBased: 'ipBased',
            ipbased: 'ipBased',
            singleLabelDomain: 'singleLabelDomain',
            toplevel: 'singleLabelDomain',
        },
    });

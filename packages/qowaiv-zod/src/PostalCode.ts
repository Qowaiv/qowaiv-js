import { PostalCode } from '@qowaiv/qowaiv';
import { QowaivIssueCode } from './QowaivError';
import { svo } from './Svo';

export const postalCode = () =>
    svo({
        type: PostalCode,
        fromJson: PostalCode.fromJSON,
        code: QowaivIssueCode.invalidPostalCode,
    });

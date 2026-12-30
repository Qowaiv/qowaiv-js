import { Guid } from '@qowaiv/qowaiv';
import { QowaivIssueCode } from './QowaivError';
import { svo } from './Svo';

export const guid = () =>
    svo({
        type: Guid,
        fromJson: Guid.fromJSON,
        code: QowaivIssueCode.invalidGuid,
    });

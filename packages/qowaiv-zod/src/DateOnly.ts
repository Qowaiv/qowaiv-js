import { DateOnly } from '@qowaiv/qowaiv';
import { QowaivIssueCode } from './QowaivError';
import { svo } from './Svo';

export const dateOnly = () =>
    svo({
        type: DateOnly,
        fromJson: DateOnly.fromJSON,
        code: QowaivIssueCode.invalidDateOnly,
    });

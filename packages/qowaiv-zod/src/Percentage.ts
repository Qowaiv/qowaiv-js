import { Percentage } from '@qowaiv/qowaiv';
import { QowaivIssueCode } from './QowaivError';
import { svo } from './Svo';

export const percentage = () =>
    svo({
        type: Percentage,
        fromJson: Percentage.fromJSON,
        code: QowaivIssueCode.invalidPercentage,
    });
